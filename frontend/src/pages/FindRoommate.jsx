import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { Users, MapPin, Phone, DollarSign, Heart, MessageCircle } from 'lucide-react';
import { fetchRoommatePosts } from '../services/api';
import RoommateFilters from '../components/RoommateFilters';
import ChatModal from '../components/ChatModal';
import { toggleFavorite, isRoommateFavorite } from '../utils/favorites';

const FindRoommate = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});
  const [selectedPost, setSelectedPost] = useState(null);
  const [isChatModalOpen, setIsChatModalOpen] = useState(false);

  useEffect(() => {
    loadPosts();
  }, [filters]);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const data = await fetchRoommatePosts(filters);
      setPosts(data);
    } catch (error) {
      console.error('Error loading posts:', error);
      toast.error('Failed to load roommate posts');
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = (postId) => {
    const isFav = toggleFavorite('roommates', postId);
    toast.success(isFav ? 'Added to favorites' : 'Removed from favorites');
    loadPosts();
  };

  const handleChat = (post) => {
    setSelectedPost(post);
    setIsChatModalOpen(true);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Find Your Perfect Roommate
      </h1>

      <RoommateFilters onFilterChange={setFilters} />

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-green-600"></div>
        </div>
      ) : posts.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-600">No roommate posts found matching your filters.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => {
            const isFav = isRoommateFavorite(post._id);
            return (
              <div
                key={post._id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-5">
                  <div className="flex items-center justify-between mb-2">
                    <Users className="h-8 w-8" />
                    <button
                      onClick={() => handleToggleFavorite(post._id)}
                      className="p-2 bg-white bg-opacity-20 rounded-full hover:bg-opacity-30 transition-colors"
                    >
                      <Heart
                        className={`h-5 w-5 ${isFav ? 'fill-white' : ''}`}
                      />
                    </button>
                  </div>
                  <h3 className="text-xl font-bold">{post.name}</h3>
                  <p className="text-green-100">Looking for {post.genderPreference} roommate</p>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      <div>
                        <span className="text-sm text-gray-600">Rent Share:</span>
                        <span className="ml-2 text-xl font-bold text-green-600">
                          ₹{post.rentShare.toLocaleString()}/mo
                        </span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <MapPin className="h-5 w-5 text-gray-600 mt-1" />
                      <div>
                        <p className="text-sm text-gray-600 mb-1">Location</p>
                        <p className="font-medium text-gray-800">{post.location}</p>
                        <p className="text-sm text-gray-600">{post.city}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Phone className="h-5 w-5 text-gray-600" />
                      <span className="text-gray-800">{post.contactNumber}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="bg-gray-50 rounded-lg p-3 mb-4">
                    <p className="text-sm text-gray-700 line-clamp-3">
                      {post.description}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleChat(post)}
                      className="flex-1 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Chat
                    </button>
                    <button
                      onClick={() => handleToggleFavorite(post._id)}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        isFav
                          ? 'bg-red-500 text-white hover:bg-red-600'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      <Heart
                        className={`h-5 w-5 ${isFav ? 'fill-white' : ''}`}
                      />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Chat Modal */}
      {selectedPost && (
        <ChatModal
          isOpen={isChatModalOpen}
          onClose={() => setIsChatModalOpen(false)}
          receiverName={selectedPost.name}
        />
      )}
    </div>
  );
};

export default FindRoommate;
