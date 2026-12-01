import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";

export default function AppLayout () {
  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader />
        {/*Nessun contenitore fisso qui per consentire sezioni full-width nelle pagine */}
        <main className="flex-1">
          <Outlet />
        </main>
      <AppFooter />
    </div>
  );
}