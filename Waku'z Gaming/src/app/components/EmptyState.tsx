import { Search, Gamepad2 } from 'lucide-react';
import { Button } from './ui/button';

interface EmptyStateProps {
  title?: string;
  description?: string;
  onReset?: () => void;
}

export function EmptyState({
  title = 'No se encontraron juegos',
  description = 'Intenta con otros términos de búsqueda o explora nuestras categorías',
  onReset,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center px-4">
      <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center mb-6">
        <Search className="w-12 h-12 text-muted-foreground" />
      </div>

      <h3 className="mb-2">{title}</h3>
      <p className="text-muted-foreground mb-6 max-w-md">{description}</p>

      {onReset && (
        <Button onClick={onReset} className="gap-2">
          <Gamepad2 className="w-4 h-4" />
          Ver todos los juegos
        </Button>
      )}
    </div>
  );
}
