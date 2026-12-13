import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./routes/ProtectedRoute";
import PublicOnlyRoute from "./routes/PublicOnlyRoute";

import AdminDashboard from "./pages/admin/Dashboard";
import AdminComplaints from "./pages/admin/Complaints";
import AdminStaff from "./pages/admin/Staff";
import AdminCategories from "./pages/admin/Categories";

import ResidentDashboard from "./pages/resident/Dashboard";
import MyComplaints from "./pages/resident/MyComplaints";

import StaffDashboard from "./pages/staff/Dashboard";

import AdminLayout from "./layouts/AdminLayout";
import ResidentLayout from "./layouts/ResidentLayout";
import StaffLayout from "./layouts/StaffLayout";

import {
  NotificationProvider,
} from "./context/NotificationContext";
import StaffAssignedComplaints from "./pages/staff/AssignedComplaints";

function App() {
  return (
    <NotificationProvider>
      <Routes>

        {/* Public */}

        <Route
          path="/"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

        <Route
          path="/login"
          element={
            <PublicOnlyRoute>
              <Login />
            </PublicOnlyRoute>
          }
        />

        <Route
          path="/register"
          element={
            <PublicOnlyRoute>
              <Register />
            </PublicOnlyRoute>
          }
        />


        {/* Admin */}

        <Route
          path="/admin"
          element={
            <ProtectedRoute
              allowedRoles={["Admin"]}
            >
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              <Navigate
                to="dashboard"
                replace
              />
            }
          />

          <Route
            path="dashboard"
            element={<AdminDashboard />}
          />

          <Route
            path="complaints"
            element={<AdminComplaints />}
          />

          <Route
            path="staff"
            element={<AdminStaff />}
          />

          <Route
            path="categories"
            element={<AdminCategories />}
          />
        </Route>


        {/* Resident */}

        <Route
          path="/resident"
          element={
            <ProtectedRoute
              allowedRoles={["Resident"]}
            >
              <ResidentLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={
              <Navigate
                to="dashboard"
                replace
              />
            }
          />

          <Route
            path="dashboard"
            element={<ResidentDashboard />}
          />

          <Route
            path="complaints"
            element={<MyComplaints />}
          />
        </Route>


        {/* Staff */}

        <Route
  path="/staff"
  element={
    <ProtectedRoute allowedRoles={["Staff"]}>
      <StaffLayout />
    </ProtectedRoute>
  }
>
  <Route
    index
    element={
      <Navigate
        to="dashboard"
        replace
      />
    }
  />

  <Route
    path="dashboard"
    element={<StaffDashboard />}
  />

  <Route
    path="complaints"
    element={<StaffAssignedComplaints />}
  />
</Route>

      </Routes>
    </NotificationProvider>
  );
}

export default App;