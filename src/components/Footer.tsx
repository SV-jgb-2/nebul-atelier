const CURRENT_YEAR = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-surface">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-muted sm:flex-row">
        <p>&copy; {CURRENT_YEAR} Nébul&apos;Atelier · Museo virtual</p>
        <p>Datos e imágenes vía API pública del Art Institute of Chicago</p>
      </div>
    </footer>
  );
}