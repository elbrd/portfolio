import { Outlet } from "react-router-dom";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

const Layout = () => {
  return (
    <div
      className="
        flex flex-col 
        min-h-screen 
        bg-(--color-bg) 
      "
    >
      <ScrollToTop />
      <Navigation />
      <main className="flex-1 mx-auto w-full max-w-6xl px-4 md:px-8">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
