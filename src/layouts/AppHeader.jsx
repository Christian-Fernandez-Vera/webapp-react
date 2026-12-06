import { Link, NavLink } from "react-router";
import { Watch } from "lucide-react";

{/* array di link di navigazione */}
const navLinks = [
  { label: "Home", path: "/" },
  { label: "Catalogo", path: "/products" },
  { label: "Chi siamo", path: "/about" },
  { label: "Nuovo Prodotto", path: "/products/new" }
];
{/* header con logo e navigazione*/}
export default function AppHeader() {
  return (
    <header className="bg-brand-dark text-brand-light border-b border-brand-surface">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Marca editoriale: serif + accento dorato */}
        <Link
          to="/"
          className="flex items-center gap-2.5 group"
        >
          <Watch className="w-6 h-6 text-brand-accent transition-transform group-hover:scale-105" />
          <span className="font-serif text-2xl font-bold tracking-wider text-brand-light group-hover:text-brand-accent transition-colors">
            QUIPURATI
          </span>
        </Link>

        {/* Navigazione principale generata da navLinks */}
        <nav aria-label="Navigazione principale">
          <ul className="flex items-center gap-8">
            {navLinks.map((item) => (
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
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

