#!/usr/bin/env python3
"""
站点字体本地化脚本（迁出妙搭 / 部署到 Cloudflare Pages 用）

做的事：
1. 扫描 src/ 里的实际用字（剔除注释），拼成子集字符集；
2. 从 Google Fonts / GitHub 下载完整字体，用 fontTools 子集化成 woff2，落到 public/fonts/；
3. 优设标题黑（仅提供 cn-font-split 分片）直接镜像分片 + 改写 CSS 路径；
4. 生成 public/fonts/fonts.css（@font-face 全部指向本地 /fonts/）。

用法：
    python3 tools/build-local-fonts.py

注意：改了页面文案后需要重跑本脚本，否则新字可能缺字。
"""

from __future__ import annotations

import json
import re
import shutil
import subprocess
import sys
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src"
OUT = ROOT / "public" / "fonts"
CACHE = ROOT / "tmp" / "fonts-src"

UA_LEGACY = (
    "Mozilla/5.0 (Windows NT 6.1) AppleWebKit/534.30 "
    "(KHTML, like Gecko) Chrome/12.0 Safari/534.30"
)

# 字体清单：family / 权重 / 输出文件名 / Google Fonts 查询串（None 表示走专用下载）
GOOGLE_FONTS = [
    ("Noto Sans SC", 400, "noto-sans-sc-400", "Noto+Sans+SC:wght@400"),
    ("Noto Sans SC", 500, "noto-sans-sc-500", "Noto+Sans+SC:wght@500"),
    ("Noto Sans SC", 600, "noto-sans-sc-600", "Noto+Sans+SC:wght@600"),
    ("Noto Sans SC", 700, "noto-sans-sc-700", "Noto+Sans+SC:wght@700"),
    ("Noto Sans SC", 900, "noto-sans-sc-900", "Noto+Sans+SC:wght@900"),
    ("Noto Serif SC", 300, "noto-serif-sc-300", "Noto+Serif+SC:wght@300"),
    ("Noto Serif SC", 400, "noto-serif-sc-400", "Noto+Serif+SC:wght@400"),
    ("Noto Serif SC", 500, "noto-serif-sc-500", "Noto+Serif+SC:wght@500"),
    ("Noto Serif SC", 600, "noto-serif-sc-600", "Noto+Serif+SC:wght@600"),
    ("Noto Serif SC", 700, "noto-serif-sc-700", "Noto+Serif+SC:wght@700"),
    ("Oswald", 400, "oswald-400", "Oswald:wght@400"),
    ("Oswald", 500, "oswald-500", "Oswald:wght@500"),
    ("Oswald", 600, "oswald-600", "Oswald:wght@600"),
    ("Oswald", 700, "oswald-700", "Oswald:wght@700"),
    ("IBM Plex Mono", 400, "ibm-plex-mono-400", "IBM+Plex+Mono:wght@400"),
    ("IBM Plex Mono", 500, "ibm-plex-mono-500", "IBM+Plex+Mono:wght@500"),
    ("IBM Plex Mono", 600, "ibm-plex-mono-600", "IBM+Plex+Mono:wght@600"),
    ("IBM Plex Mono", 700, "ibm-plex-mono-700", "IBM+Plex+Mono:wght@700"),
]

PLAYFAIR = [("Playfair Display", 500, "playfair-display-italic-500", "Playfair+Display:ital,wght@1,500")]

LXGW_CSS_URL = "https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/lxgwwenkai-regular.css"
LXGW_BASE = "https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/files/"
YSBTH_CSS_URL = (
    "https://cdn.jsdelivr.net/npm/@chinese-fonts/ysbth@3.0.0/dist/"
    "%E4%BC%98%E8%AE%BE%E6%A0%87%E9%A2%98%E9%BB%91/result.css"
)
YSBTH_BASE = "https://cdn.jsdelivr.net/npm/@chinese-fonts/ysbth@3.0.0/dist/%E4%BC%98%E8%AE%BE%E6%A0%87%E9%A2%98%E9%BB%91/"


def fetch(url: str, dest: Path | None = None, timeout: int = 120, ua: str | None = None) -> bytes:
    dest = dest or (CACHE / "tmp.bin")
    dest.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(url, headers={"User-Agent": ua or UA_LEGACY})
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        data = resp.read()
    dest.write_bytes(data)
    return data


def collect_charset() -> str:
    """扫描 src/ 的实际用字（剔除注释），补上 ASCII / 中文标点。"""
    strip_block = re.compile(r"/\*.*?\*/", re.S)
    strip_line = re.compile(r"^\s*//.*$", re.M)
    found: set[str] = set()
    for path in SRC.rglob("*"):
        if path.is_file() and path.suffix in {".ts", ".tsx", ".css", ".html"}:
            text = path.read_text(encoding="utf-8", errors="ignore")
            text = strip_line.sub("", strip_block.sub("", text))
            found.update(text)
    # 基础字符：ASCII 可打印 + 中文常见标点 + 数字单位符号
    base = "".join(chr(c) for c in range(0x20, 0x7F))
    extra = "·—…「」『』、。，；：？！（）《》【】→←↑↓↗×÷°±©®™•◆●○"
    found.update(base)
    found.update(extra)
    found.update("０１２３４５６７８９")
    # 去掉控制字符与空白
    chars = "".join(sorted(c for c in found if c.isprintable() and not c.isspace()))
    return chars + "  "


def parse_unicode_range(value: str) -> list[tuple[int, int]]:
    ranges: list[tuple[int, int]] = []
    for part in value.split(","):
        part = part.strip()
        if not part.upper().startswith("U+"):
            continue
        token = part[2:]
        if "-" in token:
            lo, hi = token.split("-")
            ranges.append((int(lo, 16), int(hi, 16)))
        else:
            code = int(token, 16)
            ranges.append((code, code))
    return ranges


def subset(src: Path, out: Path, chars_file: Path) -> None:
    out.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        sys.executable, "-m", "fontTools.subset", str(src),
        f"--text-file={chars_file}",
        "--flavor=woff2",
        f"--output-file={out}",
        "--layout-features=kern,liga",
        "--no-hinting",
        "--desubroutinize",
        "--drop-tables+=DSIG",
        "--name-IDs=*",
        "--recalc-bounds",
    ]
    subprocess.run(cmd, check=True, capture_output=True)


def google_css(query: str) -> str:
    url = f"https://fonts.googleapis.com/css2?family={query}&display=swap"
    return fetch(url, CACHE / (re.sub(r"\W+", "_", query) + ".css")).decode("utf-8")


def first_font_url(css: str) -> str:
    m = re.search(r"url\((https://[^)]+)\)", css)
    if not m:
        raise RuntimeError(f"CSS 中未找到字体地址: {css[:200]}")
    return m.group(1)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    CACHE.mkdir(parents=True, exist_ok=True)

    chars = collect_charset()
    chars_file = CACHE / "chars.txt"
    chars_file.write_text(chars, encoding="utf-8")
    print(f"[charset] {len(chars)} 字符")

    faces: list[str] = []

    # 1) Google Fonts（正文 / 标题 / 等宽 / 衬线 / 西文展示）
    for family, weight, slug, query in GOOGLE_FONTS:
        css = google_css(query)
        font_url = first_font_url(css)
        raw = CACHE / f"{slug}.src"
        if not raw.exists():
            fetch(font_url, raw)
        out = OUT / f"{slug}.woff2"
        if not (out.exists() and out.stat().st_size > 0):
            subset(raw, out, chars_file)
        faces.append(
            f"@font-face{{font-family:'{family}';font-style:normal;font-weight:{weight};"
            f"font-display:swap;src:url('./{slug}.woff2') format('woff2');}}"
        )
        print(f"[subset] {family} {weight} -> {out.stat().st_size / 1024:.0f} KB")

    for family, weight, slug, query in PLAYFAIR:
        css = google_css(query)
        font_url = first_font_url(css)
        raw = CACHE / f"{slug}.src"
        if not raw.exists():
            fetch(font_url, raw)
        out = OUT / f"{slug}.woff2"
        if not (out.exists() and out.stat().st_size > 0):
            subset(raw, out, chars_file)
        faces.append(
            f"@font-face{{font-family:'{family}';font-style:italic;font-weight:{weight};"
            f"font-display:swap;src:url('./{slug}.woff2') format('woff2');}}"
        )
        print(f"[subset] {family} italic {weight} -> {out.stat().st_size / 1024:.0f} KB")

    # 2) 霞鹜文楷：官方只提供 cn-font-split 分片（无完整字体），全量镜像 regular 字重（主力分块不带 unicode-range，按字符裁剪会缺字）
    lxgw_dir = OUT / "lxgw"
    lxgw_dir.mkdir(parents=True, exist_ok=True)
    lxgw_css = fetch(LXGW_CSS_URL, CACHE / "lxgw-regular.css").decode("utf-8")
    lxgw_names = sorted(set(re.findall(r"url\('\./files/([^']+\.woff2)'\)", lxgw_css)))
    for name in lxgw_names:
        dest = lxgw_dir / name
        if not dest.exists():
            fetch(LXGW_BASE + name, dest)
    (OUT / "lxgw.css").write_text(
        "/* 霞鹜文楷（LXGW WenKai 400）官方 cn-font-split 分片自托管，由 tools/build-local-fonts.py 生成 */\n"
        + lxgw_css.replace("./files/", "./lxgw/"),
        encoding="utf-8",
    )
    lxgw_size = sum(p.stat().st_size for p in lxgw_dir.iterdir())
    print(f"[mirror] 霞鹜文楷 分片 {len(lxgw_names)} 个 -> {lxgw_size / 1024 / 1024:.2f} MB")

    # 3) 优设标题黑：仅提供 cn-font-split 分片，镜像分片 + 改写 CSS
    ysbth_dir = OUT / "ysbth"
    ysbth_dir.mkdir(parents=True, exist_ok=True)
    css = fetch(YSBTH_CSS_URL, CACHE / "ysbth.css").decode("utf-8")
    names = sorted(set(re.findall(r'url\("?\./([0-9a-f]+\.woff2)"?\)', css)))
    for name in names:
        dest = ysbth_dir / name
        if not dest.exists():
            fetch(YSBTH_BASE + name, dest)
    css = re.sub(r'url\("?\./([0-9a-f]+\.woff2)"?\)', r"url('./ysbth/\1')", css)
    (OUT / "ysbth.css").write_text(css, encoding="utf-8")
    print(f"[mirror] 优设标题黑 分片 {len(names)} 个 -> {ysbth_dir}")

    header = (
        "/* 由 tools/build-local-fonts.py 生成，请勿手改。\n"
        f" * 子集字符数: {len(chars)}；改页面文案后请重跑脚本。\n"
        " * 全部字体自托管于 /fonts/（CSS 内使用相对 url，随应用 base 子路径解析），无任何外链字体请求。\n */\n"
    )
    (OUT / "fonts.css").write_text(header + "\n".join(faces) + "\n", encoding="utf-8")

    total = sum(p.stat().st_size for p in OUT.rglob("*") if p.is_file())
    print(f"[done] 字体总体积 {total / 1024 / 1024:.2f} MB，文件 {len(list(OUT.rglob('*')))} 个")


if __name__ == "__main__":
    main()
