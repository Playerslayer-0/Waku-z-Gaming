import { ReactNode } from 'react';
import { Game } from '../../data/games';
import { GameCard } from './GameCard';

interface GameSectionProps {
  title: string;
  icon?: ReactNode;
  games: Game[];
  onPlay?: (gameId: string) => void;
  onFavorite?: (gameId: string) => void;
}

export function GameSection({ title, icon, games, onPlay, onFavorite }: GameSectionProps) {
  if (games.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        {icon && <div className="text-primary">{icon}</div>}
        <h2 className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          {title}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {games.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            onPlay={onPlay}
            onFavorite={onFavorite}
          />
        ))}
      </div>
    </section>
  );
}
