import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home/Home";

/* 🔥 USER */
import DashboardLayout from "./pages/Dashboard/DashboardLayout";
import Dashboard from "./pages/Dashboard/Dashboard";
import Nodes from "./pages/Dashboard/Nodes";
import History from "./pages/Dashboard/History";
import Schedule from "./pages/Dashboard/Schedule";
import Alerts from "./pages/Dashboard/Alerts";
import CPUChart from "./components/CPUChart";

/* 🔥 ADMIN */
import AdminLayout from "./pages/Admin/AdminLayout";
import AdminDashboard from "./pages/Admin/Dashboard/AdminDashboard";
import Users from "./pages/Admin/Dashboard/Users";
import NodesManagement from "./pages/Admin/Dashboard/NodesManagement"; // 🔥 NEW
import AdminRoute from "../routes/AdminRoute";
import ScheduleManager from "./pages/Admin/Dashboard/ScheduleManager";
import AllUser from "./pages/Admin/Dashboard/AllUser";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* ================= USER ================= */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="nodes" element={<Nodes />} />
          <Route path="history" element={<History />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="CPUChart" element={<CPUChart />} />
        </Route>

        {/* ================= ADMIN ================= */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          {/* 🔥 NEW MAIN FEATURE */}
          <Route path="nodes" element={<NodesManagement />} />
          <Route path="schedule" element={<ScheduleManager />} />
          <Route path="history" element={<History />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="users" element={<AllUser />} />
          <Route path="CPUChart" element={<CPUChart />} /> {/* 🔥 NEW */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
