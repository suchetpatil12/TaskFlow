import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";


import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

import Login from "../pages/Login/Login";


import Dashboard from "../pages/Dashboard/Dashboard";
import Tasks from "../pages/Tasks/Tasks";
import Profile from "../pages/Profile/Profile";
import Admin from "../pages/Admin/Admin";
import AuthLayout from "../layouts/AuthLayout";
import Analytics from "../pages/Analytics/Analytics";
import Team from "../pages/Team/Team";
import Settings from "../pages/Settings/Settings";


const AppRoutes = () => {

  return (

    <BrowserRouter>

      <Routes>

        {/* Redirect */}

        <Route
          path="/"
          element={<Navigate to="/login" replace />}
        />

        {/* Public Routes */}

        <Route element={<AuthLayout />}>

          <Route
            path="/login"
            element={<Login />}
          /> 



      

        </Route>

        {/* Protected Routes */}

        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/tasks"
            element={<Tasks />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

          <Route
            path="/admin"
            element={<Admin />}
          />
          <Route path="/analytics" element={<Analytics />} />

<Route path="/team" element={<Team />} />

<Route path="/settings" element={<Settings />} />

        </Route>

        {/* 404 */}

        <Route
          path="*"
          element={<Navigate to="/login" replace />}
        />

      </Routes>

    </BrowserRouter>

  );

};

export default AppRoutes;