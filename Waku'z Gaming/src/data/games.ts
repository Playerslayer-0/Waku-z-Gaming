export type GameCategory =
  | 'accion'
  | 'aventura'
  | 'carreras'
  | 'puzzles'
  | 'multiplayer'
  | 'terror'
  | 'retro'
  | 'deportes'
  | 'estrategia'
  | 'arcade';

export interface Game {
  id: string;
  title: string;
  description: string;
  category: GameCategory;
  image: string;
  rating: number;
  plays: number;
  isFeatured?: boolean;
  isNew?: boolean;
  embedUrl?: string;
}

export const categories: { name: string; value: GameCategory; icon: string }[] = [
  { name: 'Acción', value: 'accion', icon: '⚔️' },
  { name: 'Aventura', value: 'aventura', icon: '🗺️' },
  { name: 'Carreras', value: 'carreras', icon: '🏎️' },
  { name: 'Puzzles', value: 'puzzles', icon: '🧩' },
  { name: 'Multiplayer', value: 'multiplayer', icon: '👥' },
  { name: 'Terror', value: 'terror', icon: '👻' },
  { name: 'Retro', value: 'retro', icon: '🕹️' },
  { name: 'Deportes', value: 'deportes', icon: '⚽' },
  { name: 'Estrategia', value: 'estrategia', icon: '🎯' },
  { name: 'Arcade', value: 'arcade', icon: '🎮' },
];

export const mockGames: Game[] = [
  {
    id: '1',
    title: 'Cyber Runner',
    description: 'Corre y esquiva obstáculos en un mundo cyberpunk futurista',
    category: 'accion',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=800',
    rating: 4.8,
    plays: 125430,
    isFeatured: true,
  },
  {
    id: '2',
    title: 'Neon Racer',
    description: 'Carreras a alta velocidad con gráficos neón retro',
    category: 'carreras',
    image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=800',
    rating: 4.6,
    plays: 98750,
    isFeatured: true,
  },
  {
    id: '3',
    title: 'Pixel Quest',
    description: 'Aventura retro con mecánicas modernas y puzzles desafiantes',
    category: 'aventura',
    image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800',
    rating: 4.9,
    plays: 210340,
    isFeatured: true,
    isNew: true,
  },
  {
    id: '4',
    title: 'Block Breaker Pro',
    description: 'Resuelve puzzles de bloques en niveles cada vez más complejos',
    category: 'puzzles',
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=800',
    rating: 4.5,
    plays: 87230,
  },
  {
    id: '5',
    title: 'Battle Arena',
    description: 'Combate multijugador en tiempo real con hasta 8 jugadores',
    category: 'multiplayer',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=800',
    rating: 4.7,
    plays: 156890,
    isNew: true,
  },
  {
    id: '6',
    title: 'Shadow Manor',
    description: 'Explora una mansión encantada llena de misterios y sustos',
    category: 'terror',
    image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800',
    rating: 4.4,
    plays: 65340,
  },
  {
    id: '7',
    title: 'Retro Invaders',
    description: 'Defiende la Tierra de invasores espaciales en estilo 8-bit',
    category: 'retro',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
    rating: 4.8,
    plays: 142560,
  },
  {
    id: '8',
    title: 'Soccer Legends',
    description: 'Fútbol arcade con equipos legendarios y jugadas espectaculares',
    category: 'deportes',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
    rating: 4.6,
    plays: 93450,
  },
  {
    id: '9',
    title: 'Tower Defense X',
    description: 'Estrategia y defensa de torres con oleadas infinitas',
    category: 'estrategia',
    image: 'https://images.unsplash.com/photo-1556438064-2d7646166914?w=800',
    rating: 4.7,
    plays: 108670,
  },
  {
    id: '10',
    title: 'Galactic Shooter',
    description: 'Dispara a enemigos espaciales en este shooter arcade clásico',
    category: 'arcade',
    image: 'https://images.unsplash.com/photo-1614294148960-9aa740632a87?w=800',
    rating: 4.5,
    plays: 76540,
  },
  {
    id: '11',
    title: 'Dungeon Crawler',
    description: 'Explora mazmorras procedurales llenas de tesoros y peligros',
    category: 'aventura',
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=800',
    rating: 4.9,
    plays: 189340,
    isFeatured: true,
  },
  {
    id: '12',
    title: 'Zombie Survival',
    description: 'Sobrevive oleadas de zombies en un apocalipsis post-nuclear',
    category: 'accion',
    image: 'https://images.unsplash.com/photo-1578894381163-e72c17f2d2f5?w=800',
    rating: 4.6,
    plays: 134670,
    isNew: true,
  },
  {
    id: '13',
    title: 'Color Match',
    description: 'Puzzle rápido de combinación de colores contra el reloj',
    category: 'puzzles',
    image: 'https://images.unsplash.com/photo-1611996575749-79a3a250f948?w=800',
    rating: 4.3,
    plays: 54320,
  },
  {
    id: '14',
    title: 'Drift King',
    description: 'Domina el arte del drift en circuitos urbanos',
    category: 'carreras',
    image: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800',
    rating: 4.7,
    plays: 112890,
  },
  {
    id: '15',
    title: 'Haunted Hospital',
    description: 'Escapa de un hospital abandonado lleno de entidades oscuras',
    category: 'terror',
    image: 'https://images.unsplash.com/photo-1516841273335-e39b37888115?w=800',
    rating: 4.5,
    plays: 71240,
  },
  {
    id: '16',
    title: 'Pac-Run',
    description: 'Versión moderna del clásico comecocos con power-ups nuevos',
    category: 'retro',
    image: 'https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=800',
    rating: 4.8,
    plays: 156780,
  },
  {
    id: '17',
    title: 'Basketball Star',
    description: 'Tiros libres y mates espectaculares en 3D',
    category: 'deportes',
    image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800',
    rating: 4.4,
    plays: 82340,
  },
  {
    id: '18',
    title: 'Chess Master',
    description: 'Ajedrez contra IA avanzada o amigos online',
    category: 'estrategia',
    image: 'https://images.unsplash.com/photo-1529699211952-734e80c4d42b?w=800',
    rating: 4.6,
    plays: 95670,
  },
  {
    id: '19',
    title: 'Space Pinball',
    description: 'Pinball espacial con física realista y efectos visuales',
    category: 'arcade',
    image: 'https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=800',
    rating: 4.5,
    plays: 67890,
  },
  {
    id: '20',
    title: 'Party Games',
    description: 'Colección de minijuegos para jugar con amigos',
    category: 'multiplayer',
    image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=800',
    rating: 4.7,
    plays: 143210,
    isNew: true,
  },
];

export const getFeaturedGames = () => mockGames.filter(game => game.isFeatured);
export const getNewGames = () => mockGames.filter(game => game.isNew);
export const getPopularGames = () => [...mockGames].sort((a, b) => b.plays - a.plays).slice(0, 8);
export const getGamesByCategory = (category: GameCategory) =>
  mockGames.filter(game => game.category === category);
