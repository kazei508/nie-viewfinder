import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";
import App from "./app";
import "./index.css";

/**
 * 渲染兜底页：迁出妙搭后不再依赖平台错误上报组件（原 ErrorRender 会向平台 runtime 上报），
 * 这里用纯前端实现，保证静态托管下报错也有可读页面。
 */
function RenderErrorFallback({
  error,
  resetErrorBoundary,
}: {
  error: unknown;
  resetErrorBoundary: () => void;
}) {
  const message = error instanceof Error ? error.message : String(error);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F7F9] px-6">
      <div className="w-full max-w-md border border-[#C3CAD1] bg-[#FBFCFD] p-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#5C666F]">RENDER ERROR</p>
        <h1 className="mt-3 text-xl font-semibold text-[#0F1418]">页面渲染出错</h1>
        <p className="mt-2 break-words text-sm leading-relaxed text-[#5C666F]">{message}</p>
        <button
          type="button"
          onClick={resetErrorBoundary}
          className="mt-6 border border-[#0F1418] px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#0F1418]"
        >
          重新加载
        </button>
      </div>
    </div>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter basename={process.env.CLIENT_BASE_PATH || "/"}>
      <ErrorBoundary
        fallbackRender={({ error, resetErrorBoundary }) => (
          <RenderErrorFallback error={error} resetErrorBoundary={resetErrorBoundary} />
        )}
      >
        <App />
      </ErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
);
