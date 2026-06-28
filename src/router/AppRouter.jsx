import { Routes, Route } from "react-router-dom";
import Layout from "../components/Layout";

import Dashboard from "../pages/Dashboard";
import Development from "../pages/Development";
import Workpackages from "../pages/Workpackages";
import Settings from "../pages/Settings";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="development" element={<Development />} />
        <Route path="workpackages" element={<Workpackages />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}