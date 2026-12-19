import { Navigate, Routes, Route } from "react-router-dom";
import { ScanProvider } from "@/lib/scan-context";
import { SiteLayout } from "@/components/SiteLayout";
import Home from "@/pages/Home";
import UploadPage from "@/pages/Upload";
import ResultPage from "@/pages/Result";
import Community from "@/pages/Community";
import HowItWorks from "@/pages/HowItWorks";
import About from "@/pages/About";
import NotFound from "@/pages/NotFound";

export default function App() {
  return (
    <ScanProvider>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/scan" element={<Navigate to="/scan/upload" replace />} />
          <Route path="/scan/upload" element={<UploadPage />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/community" element={<Community />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </ScanProvider>
  );
}
