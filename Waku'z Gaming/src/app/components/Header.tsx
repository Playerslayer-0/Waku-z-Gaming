import { Moon, Sun, User, Heart, Clock, Gamepad2 } from 'lucide-react';
import { Button } from './ui/button';

interface HeaderProps {
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
  onLoginClick?: () => void;
}

export function Header({ theme, onThemeToggle, onLoginClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg">
              <Gamepad2 className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                GameHub
              </h1>
              <p className="text-xs text-muted-foreground">Tu portal de minijuegos</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            <Button variant="ghost" size="sm" className="gap-2">
              <Clock className="w-4 h-4" />
              Recientes
            </Button>
            <Button variant="ghost" size="sm" className="gap-2">
              <Heart className="w-4 h-4" />
              Favoritos
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-2"
              onClick={onLoginClick}
            >
              <User className="w-4 h-4" />
              Mi Perfil
            </Button>
          </nav>

          {/* Theme toggle */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={onThemeToggle}
              className="rounded-full"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
