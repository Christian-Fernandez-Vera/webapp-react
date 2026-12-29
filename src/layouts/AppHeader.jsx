import { Link, NavLink } from "react-router";
import { Watch, LogOut } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";

// Array di link di navigazione con flag auth per proteggere i link riservati
const navLinks = [
  { label: "Home", path: "/", auth: false },
  { label: "Catalogo", path: "/products", auth: false },
  { label: "Chi siamo", path: "/about", auth: false },
  { label: "Nuovo Prodotto", path: "/products/new", auth: true },
];
// header con logo e navigazione
export default function AppHeader() {
  const { isAuthenticated, logout } = useAuth0();

  return (
    <header className="bg-brand-dark text-brand-light border-b border-brand-surface">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Marca editoriale: serif + accento dorato */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <Watch className="w-6 h-6 text-brand-accent transition-transform group-hover:scale-105" />
          <span className="font-serif text-2xl font-bold tracking-wider text-brand-light group-hover:text-brand-accent transition-colors">
            QUIPURATI
          </span>
        </Link>

        {/* Navigazione principale generata da navLinks */}
        <nav aria-label="Navigazione principale">
          <ul className="flex items-center gap-8">
            {navLinks.map(
              (item) =>
                (!item.auth || isAuthenticated) && (
                  <li key={item.path}>
                    <NavLink
                      to={item.path}
                      end={item.path === "/"}
                      className={({ isActive }) =>
                        `text-sm tracking-wide uppercase transition-colors pb-1 border-b-2 ${
                          isActive
                            ? "text-brand-accent border-brand-accent font-semibold"
                            : "text-brand-light/80 border-transparent hover:text-brand-light"
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ),
            )}

            {isAuthenticated && (
              <li>
                <button
                  type="button"
                  onClick={() =>
                    logout({
                      logoutParams: { returnTo: window.location.origin },
                    })
                  }
                  className="inline-flex items-center gap-1.5 bg-brand-surface hover:bg-brand-accent text-brand-light px-3.5 py-1.5 rounded-md text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Logout</span>
                </button>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
}
