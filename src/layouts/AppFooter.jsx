export default function AppFooter() {
  const currentYear = new Date().getFullYear();
  // footer con logo QUIPURATI in alto al centro, poi copyright in basso al centro
  return (
    <footer className="bg-brand-dark text-brand-muted border-t border-brand-surface py-8 text-center text-sm">
      <div className="max-w-6xl mx-auto px-6 space-y-1">
        <p className="font-serif text-base tracking-wider text-brand-light">
          QUIPURATI
        </p>
        <p>
          &copy; {currentYear} Quipurati — Orologi &amp; Accessori. Tutti i
          diritti riservati.
        </p>
      </div>
    </footer>
  );
}
