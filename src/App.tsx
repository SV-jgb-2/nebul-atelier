import { BrowserRouter, Route, Routes } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { useTheme } from "./hooks/useTheme";
import ArtistDetailPage from "./pages/ArtistDetailPage";
import ArtworkDetailPage from "./pages/ArtworkDetailPage";
import GalleryPage from "./pages/GalleryPage";
import NotFoundPage from "./pages/NotFoundPage";
import StartPage from "./pages/StartPage";

function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <BrowserRouter>
      <div className="flex min-h-screen flex-col">
        <Header theme={theme} onToggleTheme={toggleTheme} />

        <main className="flex-1">
          <Routes>
            <Route path="/" element={<StartPage />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/artworks/:id" element={<ArtworkDetailPage />} />
            <Route path="/artists/:id" element={<ArtistDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;