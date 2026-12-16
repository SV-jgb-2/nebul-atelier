 import ThemeToggle from "./components/ThemeToggle";
    import { useTheme } from "./hooks/useTheme";

    function App() {
      const { theme, toggleTheme } = useTheme();

      return (
        <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-6">
          <h1 className="font-serif text-4xl font-semibold text-ink">
            Nébul&apos;Atelier
          </h1>
          <p className="text-muted">Tema actual: {theme}</p>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      );
    }

    export default App;