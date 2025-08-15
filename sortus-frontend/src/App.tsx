import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Homepage from "./pages/Homepage";
import Login from "./pages/Login";
import { PublicLayout } from "./layouts/PublicLayout";
import Signup from "./pages/Signup";
import PickupRequestForm from "./pages/PickupRequestForm";
import CheckoutPage from "./pages/CheckoutPage";
import EcostoreProduct from "./pages/EcostoreProduct";
import ProductView from "./pages/ProductView";
import PriceListPage from "./pages/PriceListPage";
import Individual_Dashboard from "./pages/Individual_Dashboard";
import { ProtectedLayout } from "./layouts/ProtectedLayout";
import CartPage from "./pages/CartPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      { path: "", element: <Homepage /> },
      { path: "login", element: <Login /> },
      { path: "signup", element: <Signup /> },
      { path: "price-list", element: <PriceListPage /> },
      { path: "eco-store", element: <EcostoreProduct /> },
      { path: "product/view/:id", element: <ProductView /> },
      { path: "checkout", element: <CheckoutPage /> },
      { path: "pickup", element: <PickupRequestForm /> },
    ],
  },
  {
    path: "/",
    element: <ProtectedLayout />,
    children: [
      { path: "individual-dashboard", element: <Individual_Dashboard /> },
      { path: "cart", element: <CartPage /> },],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
