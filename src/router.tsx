import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProjectPage } from "./pages/ProjectPage";
import { SpecializationPage } from "./pages/SpecializationPage";

export function AppRouter() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<HomePage />} />
          <Route
            path="frontend"
            element={<SpecializationPage specialization="frontend" />}
          />
          <Route
            path="fullstack"
            element={<SpecializationPage specialization="fullstack" />}
          />
          <Route
            path="ai-integrations"
            element={<SpecializationPage specialization="ai-integrations" />}
          />
          <Route path="projects/:slug" element={<ProjectPage />} />
          <Route path="404" element={<NotFoundPage />} />
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
