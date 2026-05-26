import { Gamepad2, Users, Star, Zap } from 'lucide-react';
import { motion } from 'motion/react';

export function StatsBar() {
  const stats = [
    {
      icon: Gamepad2,
      value: '100+',
      label: 'Juegos',
      color: 'text-primary',
    },
    {
      icon: Users,
      value: '250K+',
      label: 'Jugadores',
      color: 'text-secondary',
    },
    {
      icon: Star,
      value: '4.8/5',
      label: 'Rating',
      color: 'text-accent',
    },
    {
      icon: Zap,
      value: '24/7',
      label: 'Online',
      color: 'text-gaming-cyan',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-card border border-border rounded-xl p-6 text-center hover:border-primary/50 transition-all hover:shadow-lg"
        >
          <div className="flex justify-center mb-3">
            <div className={`p-3 rounded-lg bg-muted ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
          </div>
          <div className="font-bold mb-1">{stat.value}</div>
          <div className="text-sm text-muted-foreground">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
}
