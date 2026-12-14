import NavBar from "../components/navbar";
import Footer from "../../../shared/components/footer";
import { Outlet } from "react-router-dom";

function ShopLayout({ children }) {
  return (
    <div className="theme-page flex min-h-screen flex-col">
      <a
        href="#shop-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-white focus:px-4 focus:py-2 focus:text-slate-900"
      >
        Skip to main content
      </a>
      <NavBar></NavBar>
      <main id="shop-main-content" tabIndex={-1} className="flex-1">
        {children || <Outlet />}
      </main>
      <Footer></Footer>
    </div>
  );
}

export default ShopLayout;
