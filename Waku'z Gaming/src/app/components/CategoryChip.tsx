import { motion } from 'motion/react';

interface CategoryChipProps {
  icon: string;
  name: string;
  isActive?: boolean;
  onClick?: () => void;
}

export function CategoryChip({ icon, name, isActive, onClick }: CategoryChipProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        flex items-center gap-2 px-4 py-2 rounded-full transition-all border-2
        ${
          isActive
            ? 'bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/30'
            : 'bg-card text-card-foreground border-border hover:border-primary/50 hover:shadow-md'
        }
      `}
    >
      <span className="text-xl">{icon}</span>
      <span className="whitespace-nowrap">{name}</span>
    </motion.button>
  );
}
