
import { useRoutes } from "react-router-dom";
import { Suspense } from "react";
import { ToastContainer } from 'react-toastify';
import AppRouter from "./routes/Router";
import ErrorBoundary from "./shared/components/ErrorBoundary";
import SmoothScrollParallax from "./shared/components/SmoothScrollParallax";

export default function App() {
  const routing = useRoutes(AppRouter);

  return (
    <ErrorBoundary>
      <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
        <div>
          <SmoothScrollParallax />
          {routing}
          <ToastContainer position="top-right" autoClose={2000} />
        </div>
      </Suspense>
    </ErrorBoundary>
  );
}
