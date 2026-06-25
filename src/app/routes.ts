import { createBrowserRouter } from "react-router";
import Layout from "../components/Layout";
import Home from "../pages/Home";
import Quienes from "../pages/Quienes";
import RepositorioProductividad from "../pages/RepositorioProductividad";
import Herramientas from "../pages/Herramientas";
import Noticias from "../pages/Noticias";
import Investigadores from "../pages/Investigadores";
import DesignSystem from "../pages/DesignSystem";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "quienes", Component: Quienes },
      { path: "repositorio-productividad", Component: RepositorioProductividad },
      { path: "herramientas", Component: Herramientas },
      { path: "noticias", Component: Noticias },
      { path: "investigadores", Component: Investigadores },
      { path: "design-system", Component: DesignSystem },
    ],
  },
]);
