import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Professionals from "./pages/Professionals";
import Business from "./pages/Business";
import Educators from "./pages/Educators";
import Trainings from "./pages/Trainings";
import Portfolio from "./pages/Portfolio";
import Resume from "./pages/Resume";
import PLGCase from "./pages/PLGCase";
import About from "./pages/About";
import Events from "./pages/Events";
import Ventures from "./pages/Ventures";
import VeriDIACase from "./pages/VeriDIACase";
import MNHEyewearCase from "./pages/MNHEyewearCase";
import CrediTradeCase from "./pages/CrediTradeCase";
import CrediTradeDemo from "./pages/CrediTradeDemo";
import BuildWithJA from "./pages/BuildWithJA";
import SentraCase from "./pages/SentraCase";
import NotFound from "./pages/NotFound";
import Unsubscribe from "./pages/Unsubscribe";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/professionals" element={<Professionals />} />
          <Route path="/business" element={<Business />} />
          <Route path="/educators" element={<Educators />} />
          <Route path="/trainings" element={<Trainings />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/sentra" element={<SentraCase />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/plg-case" element={<PLGCase />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/ventures" element={<Ventures />} />
          <Route path="/ventures/veridia" element={<VeriDIACase />} />
          <Route path="/ventures/mnh-eyewear" element={<MNHEyewearCase />} />
          <Route path="/ventures/creditrade" element={<CrediTradeCase />} />
          <Route path="/creditrade" element={<CrediTradeDemo />} />
          <Route path="/buildwithja" element={<BuildWithJA />} />
          <Route path="/unsubscribe" element={<Unsubscribe />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
