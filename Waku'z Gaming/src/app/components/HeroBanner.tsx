import { motion } from 'motion/react';
import { Sparkles, TrendingUp, Star } from 'lucide-react';

export function HeroBanner() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-secondary to-accent p-8 md:p-12 mb-8 shadow-2xl">
      {/* Animated background patterns */}
      <div className="absolute inset-0 opacity-20">
        <motion.div
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            repeatType: 'reverse',
          }}
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.3) 0%, transparent 50%)',
            backgroundSize: '100% 100%',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6" />
            <span className="text-sm font-semibold uppercase tracking-wider">
              Portal Gaming Personal
            </span>
          </div>

          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Miles de Juegos Gratis
            <br />
            <span className="text-white/90">Para Todos</span>
          </h2>

          <p className="text-lg text-white/80 mb-6 max-w-2xl">
            Descubre, juega y diviértete con nuestra colección de minijuegos
            seleccionados. Sin publicidad invasiva, solo diversión pura.
          </p>

          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <TrendingUp className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold">250K+</div>
                <div className="text-sm text-white/70">Jugadores</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <Star className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold">100+</div>
                <div className="text-sm text-white/70">Juegos</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold">4.8/5</div>
                <div className="text-sm text-white/70">Rating</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute -right-8 -bottom-8 w-64 h-64 bg-white/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="absolute -left-8 -top-8 w-48 h-48 bg-white/10 rounded-full blur-3xl"
      />
    </div>
  );
}
