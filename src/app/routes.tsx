import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ClientLayout from "./pages/client/Layout";
import Dashboard from "./pages/client/Dashboard";
import Profile from "./pages/client/Profile";
import Booking from "./pages/client/Booking";
import History from "./pages/client/History";
import Subscriptions from "./pages/client/Subscriptions";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/client",
    element: <ClientLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "profile",
        element: <Profile />,
      },
      {
        path: "booking",
        element: <Booking />,
      },
      {
        path: "history",
        element: <History />,
      },
      {
        path: "subscriptions",
        element: <Subscriptions />,
      },
    ],
  },
]);
