import { X, Maximize2, Volume2, Star } from 'lucide-react';
import { Game } from '../../data/games';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface GameModalProps {
  game: Game | null;
  isOpen: boolean;
  onClose: () => void;
}

export function GameModal({ game, isOpen, onClose }: GameModalProps) {
  if (!game) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl h-[90vh] p-0 overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary via-secondary to-accent p-4">
          <div className="flex items-center justify-between text-white">
            <div className="flex items-center gap-3">
              <div>
                <DialogTitle className="text-white mb-1">{game.title}</DialogTitle>
                <div className="flex items-center gap-3 text-sm text-white/80">
                  <Badge variant="secondary" className="capitalize">
                    {game.category}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span>{game.rating.toFixed(1)}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
              >
                <Volume2 className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-white/20"
              >
                <Maximize2 className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-white hover:bg-white/20"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Game Container */}
        <div className="flex-1 bg-black flex items-center justify-center p-8">
          <div className="text-center text-white">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center">
              <Star className="w-12 h-12" />
            </div>
            <h3 className="mb-4">Juego de Demostración</h3>
            <p className="text-white/60 mb-6 max-w-md">
              Esta es una versión de demostración. En la versión completa, aquí se
              cargaría el juego "{game.title}" mediante un iframe o integración HTML5.
            </p>
            <div className="p-6 bg-white/5 rounded-lg backdrop-blur-sm inline-block">
              <p className="text-sm text-white/40 mb-2">URL de ejemplo:</p>
              <code className="text-primary">
                {game.embedUrl || `https://ejemplo.com/juegos/${game.id}`}
              </code>
            </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="bg-card p-4 border-t border-border">
          <p className="text-sm text-muted-foreground">{game.description}</p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
