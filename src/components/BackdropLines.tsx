/**
 * 全站统一背景：冷调深灰底 + 纯线条装饰（细线网格 / 刻度 / 对焦十字线 / 几何线框）
 * 底色加深一档（#6A7581）后，银白线条透明度重新校准，保证在深灰底上依然清晰。
 */
export default function BackdropLines() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden bg-[#6A7581]">
      {/* 顶部 / 右下柔光（纯渐变，无图像） */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_-12%,rgba(255_255_255_/_0.46),transparent_58%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_112%,rgba(255_255_255_/_0.26),transparent_55%)]" />
      {/* 四角压暗，突出中区卡片 */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,transparent_38%,rgba(18_24_30_/_0.26)_100%)]" />

      {/* 细线网格（银白线条） */}
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(255_255_255_/_0.26)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255_255_255_/_0.26)_1px,transparent_1px)] [background-size:88px_88px]" />

      {/* 顶部 / 左右刻度线 */}
      <div className="absolute inset-x-0 top-0 h-4 [background-image:repeating-linear-gradient(to_right,rgba(255_255_255_/_0.68)_0_1px,transparent_1px_28px)]" />
      <div className="absolute inset-y-0 left-0 w-2 [background-image:repeating-linear-gradient(to_bottom,rgba(255_255_255_/_0.58)_0_1px,transparent_1px_20px)]" />
      <div className="absolute inset-y-0 right-0 w-2 [background-image:repeating-linear-gradient(to_bottom,rgba(255_255_255_/_0.58)_0_1px,transparent_1px_20px)]" />

      {/* 对焦十字线 */}
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/45" />
      <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white/45" />

      {/* 中心对焦圈 */}
      <div className="absolute left-1/2 top-1/2 size-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/38" />
      <div className="absolute left-1/2 top-1/2 size-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/26" />

      {/* 视口四角 L 形框线 */}
      <div className="absolute left-4 top-20 size-10 border-l-2 border-t-2 border-white/85 md:left-8 md:top-24 md:size-14" />
      <div className="absolute right-4 top-20 size-10 border-r-2 border-t-2 border-white/85 md:right-8 md:top-24 md:size-14" />
      <div className="absolute bottom-6 left-4 size-10 border-b-2 border-l-2 border-white/85 md:bottom-10 md:left-8 md:size-14" />
      <div className="absolute bottom-6 right-4 size-10 border-b-2 border-r-2 border-white/85 md:bottom-10 md:right-8 md:size-14" />

      {/* 底部细线 */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/58" />
    </div>
  );
}
