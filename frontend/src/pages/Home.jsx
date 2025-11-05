import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Users, TrendingUp } from 'lucide-react';
import { getPGCount, getRoommateCount } from '../services/api';

const Home = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({ pgs: 0, roommates: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [pgCount, roommateCount] = await Promise.all([
          getPGCount(),
          getRoommateCount(),
        ]);
        setStats({ pgs: pgCount, roommates: roommateCount });
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section
        className="relative bg-gradient-to-br from-blue-600 to-purple-700 text-white py-24"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'overlay',
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
            Find Your Stay. Find Your People.
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white drop-shadow-md font-medium">
            StayMate makes it simple.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/pg-listings')}
              className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
            >
              <Building2 className="inline-block mr-2 h-6 w-6" />
              Browse PGs
            </button>
            <button
              onClick={() => navigate('/find-roommate')}
              className="bg-green-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <Users className="inline-block mr-2 h-6 w-6" />
              Find Roommates
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Explore Our Platform
          </h2>
          
          {loading ? (
            <div className="flex justify-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {/* PG Listings Card */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <Building2 className="h-16 w-16 text-blue-600 mb-4" />
                <h3 className="text-4xl font-bold text-blue-600 mb-2">{stats.pgs}</h3>
                <p className="text-gray-700 font-semibold">Verified PG Listings</p>
              </div>

              {/* Roommate Posts Card */}
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <Users className="h-16 w-16 text-green-600 mb-4" />
                <h3 className="text-4xl font-bold text-green-600 mb-2">{stats.roommates}</h3>
                <p className="text-gray-700 font-semibold">Active Roommate Posts</p>
              </div>

              {/* Growth Card */}
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <TrendingUp className="h-16 w-16 text-purple-600 mb-4" />
                <h3 className="text-4xl font-bold text-purple-600 mb-2">100%</h3>
                <p className="text-gray-700 font-semibold">Verified Listings</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Why Choose StayMate?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Building2 className="h-10 w-10 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Verified Listings</h3>
              <p className="text-gray-600">
                All PG accommodations are verified for your peace of mind.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-green-100 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-10 w-10 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Find Roommates</h3>
              <p className="text-gray-600">
                Connect with students looking for shared accommodations.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 rounded-full p-6 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
                <TrendingUp className="h-10 w-10 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Best Pricing</h3>
              <p className="text-gray-600">
                Compare prices and amenities to find the perfect match.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
