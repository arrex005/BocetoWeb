import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { StartupApply } from "./pages/StartupApply";
import { StartupProcess } from "./pages/StartupProcess";
import { StartupCriteria } from "./pages/StartupCriteria";
import { Investors } from "./pages/Investors";
import { PortfolioStartups } from "./pages/PortfolioStartups";
import { PortfolioInvestment } from "./pages/PortfolioInvestment";
import { About } from "./pages/About";
import { Team } from "./pages/Team";
import { Press } from "./pages/Press";
import { Terms } from "./pages/Terms";
import { Privacy } from "./pages/Privacy";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "startups/aplicar", Component: StartupApply },
      { path: "startups/proceso", Component: StartupProcess },
      { path: "startups/criterios", Component: StartupCriteria },
      { path: "inversores", Component: Investors },
      { path: "portafolio/startups", Component: PortfolioStartups },
      { path: "portafolio/oportunidades", Component: PortfolioInvestment },
      { path: "nosotros", Component: About },
      { path: "equipo", Component: Team },
      { path: "prensa", Component: Press },
      { path: "terminos", Component: Terms },
      { path: "privacidad", Component: Privacy },
      { path: "contacto", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
