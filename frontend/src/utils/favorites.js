const FAVORITES_KEY = 'staymate_favorites';

export const getFavorites = () => {
  try {
    const favorites = localStorage.getItem(FAVORITES_KEY);
    return favorites ? JSON.parse(favorites) : { pgs: [], roommates: [] };
  } catch (error) {
    console.error('Error getting favorites:', error);
    return { pgs: [], roommates: [] };
  }
};

export const isPGFavorite = (pgId) => {
  const favorites = getFavorites();
  return favorites.pgs.includes(pgId);
};

export const isRoommateFavorite = (roommateId) => {
  const favorites = getFavorites();
  return favorites.roommates.includes(roommateId);
};

export const addToFavorites = (type, id) => {
  const favorites = getFavorites();
  if (!favorites[type].includes(id)) {
    favorites[type].push(id);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
  }
};

export const removeFromFavorites = (type, id) => {
  const favorites = getFavorites();
  favorites[type] = favorites[type].filter(item => item !== id);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
};

export const toggleFavorite = (type, id) => {
  const favorites = getFavorites();
  const isFavorite = favorites[type].includes(id);
  
  if (isFavorite) {
    removeFromFavorites(type, id);
    return false;
  } else {
    addToFavorites(type, id);
    return true;
  }
};
