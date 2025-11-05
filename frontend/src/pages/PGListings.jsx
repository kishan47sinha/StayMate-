import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { Heart, MapPin, Phone, User, Eye, Wifi, Wind, Utensils, Navigation } from 'lucide-react';
import { fetchPGListings, ratePGListing } from '../services/api';
import PGFilters from '../components/PGFilters';
import RatingStars from '../components/RatingStars';
import ChatModal from '../components/ChatModal';
import { toggleFavorite, isPGFavorite } from '../utils/favorites';

const PGListings = () => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const [selectedPG, setSelectedPG] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);
  const [userRating, setUserRating] = useState({});
  const userId = 'current_user_' + Date.now();

  useEffect(() => {
    loadListings();
  }, [filters]);

  const loadListings = async () => {
    try {
      setLoading(true);
      const data = await fetchPGListings(filters);
      setListings(data);
    } catch (error) {
      console.error('Error loading listings:', error);
      toast.error('Failed to load PG listings');
    } finally {
      setLoading(false);
    }
  };

  const handleRate = async (listingId, rating) => {
    try {
      await ratePGListing(listingId, userId, rating);
      toast.success('Rating submitted successfully!');
      loadListings();
      setUserRating({ ...userRating, [listingId]: rating });
    } catch (error) {
      console.error('Error rating:', error);
      toast.error('Failed to submit rating');
    }
  };

  const handleToggleFavorite = (listingId) => {
    const isFav = toggleFavorite('pgs', listingId);
    toast.success(isFav ? 'Added to favorites' : 'Removed from favorites');
    loadListings();
  };

  const handleViewDetails = (listing) => {
    setSelectedPG(listing);
    setIsDetailsModalOpen(true);
  };

  const calculateAverageRating = (ratings) => {
    if (!ratings || ratings.length === 0) return 0;
    const sum = ratings.reduce((acc, r) => acc + r.value, 0);
    return (sum / ratings.length).toFixed(1);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Browse PG Listings
      </h1>

      <PGFilters onFilterChange={setFilters} />

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-sky-500"></div>
        </div>
      ) : listings.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-600">No PG listings found matching your filters.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing) => {
            const avgRating = calculateAverageRating(listing.ratings);
            const isFav = isPGFavorite(listing._id);
            
            return (
              <div
                key={listing._id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Image */}
                <div className="relative h-48 bg-gray-200">
                  <img
                    src={listing.imageUrl}
                    alt={listing.pgName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300?text=No+Image';
                    }}
                  />
                  <button
                    onClick={() => handleToggleFavorite(listing._id)}
                    className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                  >
                    <Heart
                      className={`h-5 w-5 ${isFav ? 'fill-red-500 text-red-500' : 'text-gray-700'}`}
                    />
                  </button>
                </div>

                {/* Content */}
                <div className="p-5">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{listing.pgName}</h3>
                  
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-2xl font-bold text-sky-600">
                      ₹{listing.rent.toLocaleString()}/mo
                    </span>
                    <RatingStars rating={parseFloat(avgRating)} />
                  </div>

                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{listing.address}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{listing.ownerName}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      <span>{listing.contactNumber}</span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {listing.amenities.wifi && (
                      <span className="flex items-center gap-1 bg-sky-100 text-sky-700 px-2 py-1 rounded text-xs">
                        <Wifi className="h-3 w-3" />
                        Wi-Fi
                      </span>
                    )}
                    {listing.amenities.ac && (
                      <span className="flex items-center gap-1 bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs">
                        <Wind className="h-3 w-3" />
                        AC
                      </span>
                    )}
                    {listing.amenities.foodAvailable && (
                      <span className="flex items-center gap-1 bg-amber-100 text-amber-700 px-2 py-1 rounded text-xs">
                        <Utensils className="h-3 w-3" />
                        Food
                      </span>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleViewDetails(listing)}
                      className="flex-1 bg-sky-500 text-white py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors flex items-center justify-center gap-2"
                    >
                      <Eye className="h-4 w-4" />
                      View Details
                    </button>
                    <button
                      onClick={() => {
                        setSelectedPG(listing);
                        setIsChatModalOpen(true);
                      }}
                      className="flex-1 bg-emerald-500 text-white py-2 px-4 rounded-lg hover:bg-emerald-600 transition-colors"
                    >
                      Chat
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Details Modal */}
      {selectedPG && isDetailsModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="bg-sky-500 text-white p-6 rounded-t-lg">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold">{selectedPG.pgName}</h2>
                <button
                  onClick={() => setIsDetailsModalOpen(false)}
                  className="text-white hover:bg-sky-600 p-2 rounded-full transition-colors"
                >
                  ×
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Image */}
              <img
                src={selectedPG.imageUrl}
                alt={selectedPG.pgName}
                className="w-full h-64 object-cover rounded-lg mb-6"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x400?text=No+Image';
                }}
              />

              {/* Rent */}
              <div className="text-3xl font-bold text-sky-600 mb-4">
                ₹{selectedPG.rent.toLocaleString()}/month
              </div>

              {/* Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-gray-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-800">Address</p>
                    <p className="text-gray-600">{selectedPG.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Navigation className="h-5 w-5 text-gray-600 mt-1" />
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800">Location</p>
                    <p className="text-gray-600 mb-2">{selectedPG.location}</p>
                    <a
                      href={selectedPG.googleMapsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm font-semibold"
                    >
                      <MapPin className="h-4 w-4" />
                      View on Google Maps
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <User className="h-5 w-5 text-gray-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-800">Owner</p>
                    <p className="text-gray-600">{selectedPG.ownerName}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-gray-600 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-800">Contact</p>
                    <p className="text-gray-600">{selectedPG.contactNumber}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <span className="text-gray-600 mt-1">🏙️</span>
                  <div>
                    <p className="font-semibold text-gray-800">City</p>
                    <p className="text-gray-600">{selectedPG.city}</p>
                  </div>
                </div>
              </div>

              {/* Amenities */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">Amenities</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 bg-sky-50 p-3 rounded-lg">
                    <Wifi className="h-5 w-5 text-sky-600" />
                    <span className="text-gray-700">Wi-Fi: {selectedPG.amenities.wifi ? 'Yes' : 'No'}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-emerald-50 p-3 rounded-lg">
                    <Wind className="h-5 w-5 text-emerald-600" />
                    <span className="text-gray-700">AC: {selectedPG.amenities.ac ? 'Yes' : 'No'}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-amber-50 p-3 rounded-lg">
                    <Utensils className="h-5 w-5 text-amber-600" />
                    <span className="text-gray-700">Food: {selectedPG.amenities.foodAvailable ? 'Yes' : 'No'}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-violet-50 p-3 rounded-lg">
                    <Navigation className="h-5 w-5 text-violet-600" />
                    <span className="text-gray-700">Distance: {selectedPG.amenities.distance}</span>
                  </div>
                </div>
              </div>

              {/* Rating Section */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-gray-800 mb-3">Rate this PG</h3>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <RatingStars
                      rating={calculateAverageRating(selectedPG.ratings)}
                      interactive={false}
                    />
                    <span className="text-sm text-gray-600">
                      ({selectedPG.ratings?.length || 0} ratings)
                    </span>
                  </div>
                  <div className="mt-4">
                    <p className="text-sm font-medium text-gray-700 mb-2">Your Rating:</p>
                    <RatingStars
                      rating={userRating[selectedPG._id] || 0}
                      onRate={(rating) => handleRate(selectedPG._id, rating)}
                      interactive={true}
                    />
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <button
                  onClick={() => {
                    setIsDetailsModalOpen(false);
                    handleToggleFavorite(selectedPG._id);
                  }}
                  className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-colors flex items-center justify-center gap-2 ${
                    isPGFavorite(selectedPG._id)
                      ? 'bg-rose-500 text-white hover:bg-rose-600'
                      : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                  }`}
                >
                  <Heart
                    className={`h-5 w-5 ${
                      isPGFavorite(selectedPG._id) ? 'fill-white' : ''
                    }`}
                  />
                  {isPGFavorite(selectedPG._id) ? 'Remove from Favorites' : 'Add to Favorites'}
                </button>
                <button
                  onClick={() => {
                    setIsDetailsModalOpen(false);
                    setIsChatModalOpen(true);
                  }}
                  className="flex-1 bg-emerald-500 text-white py-3 px-6 rounded-lg hover:bg-emerald-600 transition-colors font-semibold"
                >
                  Chat with Owner
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Chat Modal */}
      {selectedPG && (
        <ChatModal
          isOpen={isChatModalOpen}
          onClose={() => setIsChatModalOpen(false)}
          receiverName={selectedPG.ownerName}
        />
      )}
    </div>
  );
};

export default PGListings;
