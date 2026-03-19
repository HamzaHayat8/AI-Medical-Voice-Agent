import { createBrowserRouter } from "react-router-dom";
import CreateUser from "../pages/auth/CreateUser";
import Home from "../pages/web/Home";
import LoginUser from "../pages/auth/LoginUser";
import Dashboard from "../pages/dashboard/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import { InputOTPForm } from "../pages/auth/Otp_Verifiction";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/signup",
    element: <CreateUser />,
  },
  {
    path: "/login",
    element: <LoginUser />,
  },
  {
    path: "/otp-verification",
    element: <InputOTPForm />,
  },
  {
    path: "/dashboard",
    element: (
      <ProtectedRoute>
        <Dashboard />
      </ProtectedRoute>
    ),
  },
]);
