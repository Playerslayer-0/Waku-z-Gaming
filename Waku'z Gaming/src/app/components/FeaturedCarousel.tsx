import { useState } from 'react';
import { ChevronLeft, ChevronRight, Play, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Game } from '../../data/games';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface FeaturedCarouselProps {
  games: Game[];
  onPlay?: (gameId: string) => void;
}

export function FeaturedCarousel({ games, onPlay }: FeaturedCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (games.length === 0) return null;

  const currentGame = games[currentIndex];

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? games.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === games.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="relative rounded-2xl overflow-hidden mb-12 h-[400px] md:h-[500px] bg-card border border-border">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${currentGame.image})`,
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center">
            <div className="container mx-auto px-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-4">
                  {currentGame.isFeatured && (
                    <Badge className="bg-primary text-primary-foreground">
                      DESTACADO
                    </Badge>
                  )}
                  {currentGame.isNew && (
                    <Badge className="bg-accent text-accent-foreground">
                      NUEVO
                    </Badge>
                  )}
                  <Badge variant="outline" className="text-white border-white/50 capitalize">
                    {currentGame.category}
                  </Badge>
                </div>

                <motion.h2
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-4xl md:text-6xl font-bold text-white mb-4"
                >
                  {currentGame.title}
                </motion.h2>

                <motion.p
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-lg text-white/90 mb-6"
                >
                  {currentGame.description}
                </motion.p>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-4 mb-6"
                >
                  <div className="flex items-center gap-2 text-white">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{currentGame.rating.toFixed(1)}</span>
                  </div>
                  <div className="h-4 w-px bg-white/30" />
                  <span className="text-white/80">
                    {currentGame.plays.toLocaleString()} jugadas
                  </span>
                </motion.div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  <Button
                    size="lg"
                    onClick={() => onPlay?.(currentGame.id)}
                    className="gap-2 bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/50"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    Jugar Ahora
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      {games.length > 1 && (
        <>
          <Button
            variant="ghost"
            size="icon"
            onClick={handlePrevious}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-sm"
          >
            <ChevronLeft className="w-6 h-6" />
          </Button>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/40 hover:bg-black/60 text-white backdrop-blur-sm"
          >
            <ChevronRight className="w-6 h-6" />
          </Button>
        </>
      )}

      {/* Dots Indicator */}
      {games.length > 1 && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {games.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentIndex
                  ? 'w-8 bg-white'
                  : 'bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
