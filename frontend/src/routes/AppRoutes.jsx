import { createBrowserRouter } from "react-router-dom";
import CreateUser from "../pages/auth/CreateUser";
import Home from "../pages/web/Home";
import LoginUser from "../pages/auth/LoginUser";
import Dashboard from "../pages/dashboard/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import { InputOTPForm } from "../pages/auth/Otp_Verifiction";
import LandingPages from "../pages/dashboard/LandingPages";
import Layout from "../pages/dashboard/Layout";
import ViewPage from "../pages/dashboard/ViewPage";
import Dashboard_temp from "../pages/dashboard/Dashboard_temp";
import PricingCards from "../pages/dashboard/PricingCards";
import E_Commerce from "../pages/dashboard/E_Commerce";
import Profile from "../pages/dashboard/Profile";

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
        <Layout>
          <Dashboard />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/profile",
    element: (
      <ProtectedRoute>
        <Layout>
          <Profile />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/landing-pages",
    element: (
      <ProtectedRoute>
        <Layout>
          <LandingPages />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/dashboard-temp",
    element: (
      <ProtectedRoute>
        <Layout>
          <Dashboard_temp />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/pricing-cards",
    element: (
      <ProtectedRoute>
        <Layout>
          <PricingCards />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/dashboard/ecommerce-store",
    element: (
      <ProtectedRoute>
        <Layout>
          <E_Commerce />
        </Layout>
      </ProtectedRoute>
    ),
  },
  {
    path: "/view-page/:id",
    element: (
      <ProtectedRoute>
        <Layout>
          <ViewPage />
        </Layout>
      </ProtectedRoute>
    ),
  },
]);
