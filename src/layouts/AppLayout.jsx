import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";
import { ToastContainer } from "react-toastify";

export default function AppLayout () {
  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader />
       {/* Contenitore flessibile per le pagine renderizzate dal router */}
        <main className="flex-1">
          <Outlet />
        </main>

      <AppFooter />
      {/* Contenitore di notifica globale (posizione fissa, non altera il layout) */}
      <ToastContainer position="bottom-right" theme="dark" />
    </div>
  );
}