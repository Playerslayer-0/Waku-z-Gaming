import { useState, useEffect } from 'react';
import { Flame, TrendingUp, Sparkles, Filter } from 'lucide-react';
import { Header } from './components/Header';
import { SearchBar } from './components/SearchBar';
import { CategoryChip } from './components/CategoryChip';
import { GameSection } from './components/GameSection';
import { GameModal } from './components/GameModal';
import { AuthModal } from './components/AuthModal';
import { ScrollToTop } from './components/ScrollToTop';
import { StatsBar } from './components/StatsBar';
import { EmptyState } from './components/EmptyState';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { Footer } from './components/Footer';
import { toast } from 'sonner';
import { Toaster } from './components/ui/sonner';
import {
  mockGames,
  categories,
  getFeaturedGames,
  getNewGames,
  getPopularGames,
  getGamesByCategory,
  GameCategory,
  Game,
} from '../data/games';

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<GameCategory | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isGameModalOpen, setIsGameModalOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const handleThemeToggle = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handlePlay = (gameId: string) => {
    const game = mockGames.find((g) => g.id === gameId);
    if (game) {
      setSelectedGame(game);
      setIsGameModalOpen(true);
      toast.success(`Iniciando ${game.title}...`, {
        description: 'El juego se cargará en un momento',
      });
    }
  };

  const handleFavorite = (gameId: string) => {
    setFavorites((prev) => {
      const isAlreadyFavorite = prev.includes(gameId);
      const game = mockGames.find((g) => g.id === gameId);

      if (isAlreadyFavorite) {
        toast.info(`${game?.title} eliminado de favoritos`);
        return prev.filter((id) => id !== gameId);
      } else {
        toast.success(`${game?.title} añadido a favoritos`, {
          icon: '❤️',
        });
        return [...prev, gameId];
      }
    });
  };

  const filteredGames = mockGames.filter((game) => {
    const matchesSearch = game.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase()) ||
      game.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || game.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredGames = getFeaturedGames();
  const newGames = getNewGames();
  const popularGames = getPopularGames();

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="bottom-right" />

      <GameModal
        game={selectedGame}
        isOpen={isGameModalOpen}
        onClose={() => setIsGameModalOpen(false)}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />

      <Header
        theme={theme}
        onThemeToggle={handleThemeToggle}
        onLoginClick={() => setIsAuthModalOpen(true)}
      />

      <main className="container mx-auto px-4 py-8">
        <FeaturedCarousel games={featuredGames} onPlay={handlePlay} />

        <StatsBar />

        {/* Search Bar */}
        <div className="flex justify-center mb-8">
          <SearchBar value={searchQuery} onChange={setSearchQuery} />
        </div>

        {/* Categories */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <Filter className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">Categorías</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            <CategoryChip
              icon="🎮"
              name="Todos"
              isActive={selectedCategory === null}
              onClick={() => setSelectedCategory(null)}
            />
            {categories.map((category) => (
              <CategoryChip
                key={category.value}
                icon={category.icon}
                name={category.name}
                isActive={selectedCategory === category.value}
                onClick={() => setSelectedCategory(category.value)}
              />
            ))}
          </div>
        </div>

        {/* Search Results or Main Sections */}
        {searchQuery || selectedCategory ? (
          <GameSection
            title={
              searchQuery
                ? `Resultados para "${searchQuery}"`
                : `Categoría: ${categories.find((c) => c.value === selectedCategory)?.name}`
            }
            games={filteredGames}
            onPlay={handlePlay}
            onFavorite={handleFavorite}
          />
        ) : (
          <>
            <GameSection
              title="Destacados del Momento"
              icon={<Flame className="w-6 h-6" />}
              games={featuredGames}
              onPlay={handlePlay}
              onFavorite={handleFavorite}
            />

            <GameSection
              title="Recién Agregados"
              icon={<Sparkles className="w-6 h-6" />}
              games={newGames}
              onPlay={handlePlay}
              onFavorite={handleFavorite}
            />

            <GameSection
              title="Más Populares"
              icon={<TrendingUp className="w-6 h-6" />}
              games={popularGames}
              onPlay={handlePlay}
              onFavorite={handleFavorite}
            />

            {favorites.length > 0 && (
              <GameSection
                title="Tus Favoritos"
                icon={<span className="text-2xl">❤️</span>}
                games={mockGames.filter((game) => favorites.includes(game.id))}
                onPlay={handlePlay}
                onFavorite={handleFavorite}
              />
            )}
          </>
        )}

        {filteredGames.length === 0 && (searchQuery || selectedCategory) && (
          <EmptyState
            title="No se encontraron juegos"
            description={
              searchQuery
                ? `No encontramos resultados para "${searchQuery}". Intenta con otros términos.`
                : 'No hay juegos en esta categoría aún. Explora otras categorías.'
            }
            onReset={() => {
              setSearchQuery('');
              setSelectedCategory(null);
            }}
          />
        )}
      </main>

      <Footer />

      <ScrollToTop />
    </div>
  );
}