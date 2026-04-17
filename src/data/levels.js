export const LEVELS = [
  { min: 0, max: 0, title: 'Kitchen Newbie', emoji: '🥚', color: '#9B8EC4', description: 'Just getting started!' },
  { min: 1, max: 2, title: 'Beginner Cook', emoji: '🍳', color: '#60A5FA', description: 'Taking your first steps' },
  { min: 3, max: 7, title: 'Home Cook', emoji: '🥘', color: '#34D399', description: 'Comfortable in the kitchen' },
  { min: 8, max: 14, title: 'Sous Chef', emoji: '🍲', color: '#FFE66D', description: 'Getting serious' },
  { min: 15, max: 24, title: 'Chef', emoji: '👨‍🍳', color: '#FB923C', description: 'A seasoned cook' },
  { min: 25, max: 39, title: 'Master Chef', emoji: '⭐', color: '#F472B6', description: 'Mastering the craft' },
  { min: 40, max: 59, title: 'Culinary Artist', emoji: '🎨', color: '#A78BFA', description: 'Food as art' },
  { min: 60, max: 99, title: 'Kitchen Legend', emoji: '🏆', color: '#FF6B6B', description: 'A true legend' },
  { min: 100, max: Infinity, title: 'Gastronomic God', emoji: '👑', color: '#FFD700', description: 'Beyond mortal cooking' },
];

export function getLevel(count) {
  return LEVELS.find((l) => count >= l.min && count <= l.max) || LEVELS[0];
}

export function getNextLevel(count) {
  const current = getLevel(count);
  const currentIdx = LEVELS.indexOf(current);
  return LEVELS[currentIdx + 1] || null;
}

export function getProgress(count) {
  const current = getLevel(count);
  const next = getNextLevel(count);
  if (!next) return 1;
  const span = next.min - current.min;
  const progress = (count - current.min) / span;
  return Math.min(1, Math.max(0, progress));
}
