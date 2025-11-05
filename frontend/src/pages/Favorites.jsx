import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { Heart, MapPin, Phone, User, DollarSign, Trash2 } from 'lucide-react';
import { fetchPGListings, fetchRoommatePosts } from '../services/api';
import { getFavorites, removeFromFavorites } from '../utils/favorites';
import { useNavigate } from 'react-router-dom';

const Favorites = () => {
  const [favoritePGs, setFavoritePGs] = useState([]);
  const [favoriteRoommates, setFavoriteRoommates] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = async () => {
    try {
      setLoading(true);
      const favorites = getFavorites();
      
      if (favorites.pgs.length > 0) {
        const pgData = await fetchPGListings();
        const filteredPGs = pgData.filter(pg => favorites.pgs.includes(pg._id));
        setFavoritePGs(filteredPGs);
      }

      if (favorites.roommates.length > 0) {
        const roommateData = await fetchRoommatePosts();
        const filteredRoommates = roommateData.filter(rm => favorites.roommates.includes(rm._id));
        setFavoriteRoommates(filteredRoommates);
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
      toast.error('Failed to load favorites');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = (type, id) => {
    removeFromFavorites(type, id);
    toast.success('Removed from favorites');
    loadFavorites();
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
        </div>
      </div>
    );
  }

  const totalFavorites = favoritePGs.length + favoriteRoommates.length;

  if (totalFavorites === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
          My Favorites
        </h1>
        <div className="text-center py-20">
          <Heart className="h-24 w-24 text-gray-300 mx-auto mb-4" />
          <p className="text-xl text-gray-600 mb-4">No favorites yet</p>
          <p className="text-gray-500 mb-8">Start browsing PGs and roommates to save your favorites!</p>
          <div className="flex gap-4 justify-center">
            <button
              onClick={() => navigate('/pg-listings')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Browse PGs
            </button>
            <button
              onClick={() => navigate('/find-roommate')}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Find Roommates
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        My Favorites
      </h1>

      {/* PG Favorites */}
      {favoritePGs.length > 0 && (
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <Heart className="h-6 w-6 text-blue-600" />
            PG Listings ({favoritePGs.length})
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoritePGs.map((pg) => (
              <div
                key={pg._id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-48 bg-gray-200">
                  <img
                    src={pg.imageUrl}
                    alt={pg.pgName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                    }}
                  />
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{pg.pgName}</h3>
                  <div className="text-2xl font-bold text-blue-600 mb-4">
                    ₹{pg.rent.toLocaleString()}/mo
                  </div>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{pg.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{pg.ownerName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>{pg.contactNumber}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleRemoveFavorite('pgs', pg._id)}
                    className="w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove from Favorites
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Roommate Favorites */}
      {favoriteRoommates.length > 0 && (
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center gap-2">
            <Heart className="h-6 w-6 text-green-600" />
            Roommate Posts ({favoriteRoommates.length})
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteRoommates.map((roommate) => (
              <div
                key={roommate._id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-5">
                  <h3 className="text-xl font-bold">{roommate.name}</h3>
                  <p className="text-green-100">Looking for {roommate.genderPreference} roommate</p>
                </div>
                <div className="p-5">
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      <span className="text-xl font-bold text-green-600">
                        ₹{roommate.rentShare.toLocaleString()}/mo
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-5 w-5 text-gray-600 mt-1" />
                      <div>
                        <p className="font-medium text-gray-800">{roommate.location}</p>
                        <p className="text-sm text-gray-600">{roommate.city}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-5 w-5 text-gray-600" />
                      <span className="text-gray-800">{roommate.contactNumber}</span>
                    </div>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <p className="text-sm text-gray-700 line-clamp-2">
                      {roommate.description}
                    </p>
                  </div>
                  <button
                    onClick={() => handleRemoveFavorite('roommates', roommate._id)}
                    className="w-full bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <Trash2 className="h-4 w-4" />
                    Remove from Favorites
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Favorites;
