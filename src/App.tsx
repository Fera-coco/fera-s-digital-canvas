import { Fragment, lazy, Suspense, useEffect, useState } from "react";
import { getLang, onLangChange } from "@/lib/i18n";
import { BrowserRouter, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { trackVisit } from "@/lib/track";
import Header from "@/components/exhibition/Header";
import RoomTransition from "@/components/exhibition/RoomTransition";
import ReturnToWalk from "@/components/exhibition/ReturnToWalk";
import { useReveal, useScrollManager } from "@/hooks/use-exhibition";
import TicketDesk from "./pages/TicketDesk";
import HomePage from "./pages/HomePage";
import SiteFooter from "@/components/SiteFooter";
import GalleryWalk from "./pages/GalleryWalk";
import CollectionPage from "./pages/CollectionPage";
import CuratorPage from "./pages/CuratorPage";
import StudioPage from "./pages/StudioPage";
import ContactPage from "./pages/ContactPage";
import StorefrontsPage from "./pages/StorefrontsPage";
import CaseStudy from "./pages/CaseStudy";
import NotFound from "./pages/NotFound";
import OpenCallPage from "./pages/OpenCallPage";
import OpenCallApply from "./pages/OpenCallApply";

const OpenCallAdmin = lazy(() => import("./pages/OpenCallAdmin"));

const Rooms = () => {
  const { pathname } = useLocation();
  useEffect(() => trackVisit(pathname), [pathname]);
  useScrollManager();
  useReveal();
  return (
    <>
      <Header />
      <RoomTransition />
      <Outlet />
      <ReturnToWalk />
      {pathname !== "/visit" && !pathname.startsWith("/open-call/admin") && <SiteFooter />}
    </>
  );
};

const Layout = () => {
  const [lang, setLang] = useState(getLang());
  useEffect(() => onLangChange(setLang), []);
  // Switching language remounts the rooms so every string is re-read in the new language.
  return (
    <Fragment key={lang}>
      <Rooms />
    </Fragment>
  );
};

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/gallery" element={<TicketDesk />} />
        <Route path="/visit" element={<GalleryWalk />} />
        <Route path="/collection" element={<CollectionPage />} />
        <Route path="/work/:slug" element={<CaseStudy />} />
        <Route path="/curator" element={<CuratorPage />} />
        <Route path="/studio" element={<StudioPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/websites" element={<StorefrontsPage />} />
        <Route path="/storefronts" element={<StorefrontsPage />} />
        <Route path="/open-call" element={<OpenCallPage />} />
        <Route path="/site-web-gratuit" element={<OpenCallPage />} />
        <Route path="/apply" element={<OpenCallApply />} />
        <Route
          path="/open-call/admin"
          element={
            <Suspense fallback={<p className="label pt-40 text-center text-stone">Opening the back office…</p>}>
              <OpenCallAdmin />
            </Suspense>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
