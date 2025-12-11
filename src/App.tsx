import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import SectorOverview from "./pages/SectorOverview";
import ArticleExplorer from "./pages/ArticleExplorer";
import RelationshipGraph from "./pages/RelationshipGraph";
import SectorDeepDive from "./pages/SectorDeepDive";
import AnomalyRisk from "./pages/AnomalyRisk";
import CrawlerControl from "./pages/CrawlerControl";
import ConfigEditor from "./pages/ConfigEditor";
import SystemHealth from "./pages/SystemHealth";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<SectorOverview />} />
            <Route path="/explorer" element={<ArticleExplorer />} />
            <Route path="/graph" element={<RelationshipGraph />} />
            <Route path="/sector" element={<SectorDeepDive />} />
            <Route path="/anomalies" element={<AnomalyRisk />} />
            <Route path="/crawler" element={<CrawlerControl />} />
            <Route path="/config" element={<ConfigEditor />} />
            <Route path="/health" element={<SystemHealth />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
