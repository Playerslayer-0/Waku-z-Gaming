import { Github, Twitter, Youtube, Heart, Gamepad2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo y descripción */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg">
                <Gamepad2 className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                GameHub
              </h3>
            </div>
            <p className="text-sm text-muted-foreground mb-4 max-w-md">
              Una plataforma de minijuegos creada con pasión para la comunidad gamer.
              Proyecto personal sin fines de lucro, enfocado en la diversión y
              nostalgia de los juegos clásicos.
            </p>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <span>Hecho con</span>
              <Heart className="w-4 h-4 fill-red-500 text-red-500" />
              <span>para los gamers</span>
            </div>
          </div>

          {/* Enlaces rápidos */}
          <div>
            <h4 className="font-semibold mb-4">Enlaces</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Sobre el Proyecto
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Categorías
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Juegos Nuevos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Populares
                </a>
              </li>
            </ul>
          </div>

          {/* Redes sociales */}
          <div>
            <h4 className="font-semibold mb-4">Síguenos</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="p-2 rounded-lg bg-muted hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>© 2026 GameHub. Proyecto personal y fan-made.</p>
          <p className="mt-2">
            Todos los juegos pertenecen a sus respectivos creadores. Este es un
            proyecto educativo sin fines comerciales.
          </p>
        </div>
      </div>
    </footer>
  );
}
