import { Star, Play, Heart, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { Game } from '../../data/games';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

interface GameCardProps {
  game: Game;
  onPlay?: (gameId: string) => void;
  onFavorite?: (gameId: string) => void;
}

export function GameCard({ game, onPlay, onFavorite }: GameCardProps) {
  const formatPlays = (plays: number) => {
    if (plays >= 1000000) return `${(plays / 1000000).toFixed(1)}M`;
    if (plays >= 1000) return `${(plays / 1000).toFixed(1)}K`;
    return plays.toString();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-card rounded-xl overflow-hidden border border-border hover:border-primary/50 transition-all shadow-lg hover:shadow-2xl hover:shadow-primary/20"
    >
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        <img
          src={game.image}
          alt={game.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay gradiente */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

        {/* Badges en la imagen */}
        <div className="absolute top-3 left-3 flex gap-2">
          {game.isNew && (
            <Badge className="bg-accent text-accent-foreground px-2 py-1">
              NUEVO
            </Badge>
          )}
          {game.isFeatured && (
            <Badge className="bg-primary text-primary-foreground px-2 py-1">
              DESTACADO
            </Badge>
          )}
        </div>

        {/* Botón de favorito */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFavorite?.(game.id);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
        >
          <Heart className="w-5 h-5 text-white hover:text-red-500 transition-colors" />
        </button>

        {/* Botón Play centrado */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            onClick={() => onPlay?.(game.id)}
            size="lg"
            className="rounded-full w-16 h-16 bg-primary hover:bg-primary/90 shadow-lg"
          >
            <Play className="w-8 h-8 fill-current" />
          </Button>
        </div>

        {/* Views counter */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 text-white text-sm bg-black/40 px-2 py-1 rounded-lg backdrop-blur-sm">
          <Eye className="w-4 h-4" />
          <span>{formatPlays(game.plays)}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="truncate mb-2 text-card-foreground group-hover:text-primary transition-colors">
          {game.title}
        </h3>

        <p className="text-sm text-muted-foreground mb-3 line-clamp-2 min-h-[2.5rem]">
          {game.description}
        </p>

        {/* Rating y categoría */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm">{game.rating.toFixed(1)}</span>
          </div>

          <Badge variant="outline" className="capitalize">
            {game.category}
          </Badge>
        </div>
      </div>
    </motion.div>
  );
}
