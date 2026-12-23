import type { RouteObject } from "react-router-dom";
import NotFound from "../pages/NotFound";
import Home from "../pages/home/page";
import KerafoxyPage from "../pages/info/kerafoxy/page";
import KerafoxyPricePage from "../pages/info/kerafoxy-price/page";
import KerafoxyProductPage from "../pages/info/kerafoxy-product/page";
import ComparisonPage from "../pages/info/comparison/page";
import WhyGroutPage from "../pages/info/why-grout/page";
import PolyureaPage from "../pages/info/polyurea/page";
import MoveInOrderPage from "../pages/info/move-in-order/page";
import SiliconePage from "../pages/info/silicone/page";
import TileRepairPage from "../pages/info/tile-repair/page";
import InsectScreenPage from "../pages/info/insect-screen/page";
import CountertopPolishingPage from "../pages/info/countertop-polishing/page";
import AreaHubPage from "../pages/area/page";
import PortfolioListPage from "../pages/portfolio/list";
import PortfolioDetailPage from "../pages/portfolio/detail";
import ColorsPage from "../pages/colors/page";
import PrivacyPage from "../pages/privacy/page";

const routes: RouteObject[] = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/privacy",
    element: <PrivacyPage />,
  },
  {
    path: "/info/kerafoxy",
    element: <KerafoxyPage />,
  },
  {
    path: "/info/kerafoxy-price",
    element: <KerafoxyPricePage />,
  },
  {
    path: "/info/kerafoxy-product",
    element: <KerafoxyProductPage />,
  },
  {
    path: "/info/comparison",
    element: <ComparisonPage />,
  },
  {
    path: "/info/why-grout",
    element: <WhyGroutPage />,
  },
  {
    path: "/info/polyurea",
    element: <PolyureaPage />,
  },
  {
    path: "/info/move-in-order",
    element: <MoveInOrderPage />,
  },
  {
    path: "/info/silicone",
    element: <SiliconePage />,
  },
  {
    path: "/info/tile-repair",
    element: <TileRepairPage />,
  },
  {
    path: "/info/insect-screen",
    element: <InsectScreenPage />,
  },
  {
    path: "/info/countertop-polishing",
    element: <CountertopPolishingPage />,
  },
  {
    path: "/portfolio",
    element: <PortfolioListPage />,
  },
  {
    path: "/portfolio/:slug",
    element: <PortfolioDetailPage />,
  },
  {
    path: "/colors",
    element: <ColorsPage />,
  },
  {
    path: "/area/:slug",
    element: <AreaHubPage />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
];

export default routes;
