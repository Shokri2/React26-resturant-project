import "./App.css";
import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import LandingPage from "./Pages/LandingPage/LandingPage.jsx";
import ProtectedRoute from "./Component/Routes/ProtectedRoute.jsx";

// Loaded only when the page is opened
const Register = lazy(() => import("./Component/Auth/Register.jsx"));
const Login = lazy(() => import("./Component/Auth/Login.jsx"));
const MenuPage = lazy(() => import("./Pages/Menu/MenuPage.jsx"));
const ViewItem = lazy(() => import("./Component/menu/Viewitem.jsx"));
const Cart = lazy(() => import("./Pages/Cart/Cart.jsx"));
const Contact = lazy(() => import("./Pages/Contact/Contact.jsx"));
const Reservations = lazy(() => import("./Pages/Reserv/Res.jsx"));
const UserDashboard = lazy(
  () => import("./Component/User/Dashboard/Dashboard.jsx"),
);
const AdminDashboard = lazy(
  () => import("./Component/Admin/Dashboard/Dashboard.jsx"),
);

function App() {
  return (
    <>
      <Toaster position="top-center" />

      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/menu/:id" element={<ViewItem />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/user/dashboard" element={<UserDashboard />} />
          </Route>

          <Route element={<ProtectedRoute role="admin" />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
