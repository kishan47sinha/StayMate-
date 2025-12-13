import { useEffect, useState } from 'react';
import { getMyPGListings, getMyRoommatePosts } from '../services/api';
import { useAuth } from '../context/AuthContext';

const MyListings = () => {
  const { user } = useAuth();
  const [pgs, setPgs] = useState([]);
  const [roommates, setRoommates] = useState([]);

  useEffect(() => {
    if (!user) return;
    const load = async () => {
      try {
        const [pgData, rmData] = await Promise.all([
          getMyPGListings(),
          getMyRoommatePosts(),
        ]);
        setPgs(pgData);
        setRoommates(rmData);
      } catch (err) {
        console.error('Error loading my listings', err);
      }
    };
    load();
  }, [user]);

  if (!user) return <div className="container mx-auto px-4 py-8">Please login to view your listings.</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">My Listings</h1>
      <div className="space-y-8">
        <div>
          <h2 className="text-xl font-semibold mb-2">My PG Listings</h2>
          {pgs.length === 0 ? (
            <p className="text-gray-600">You have not added any PG listings yet.</p>
          ) : (
            <ul className="list-disc list-inside text-gray-700">
              {pgs.map((pg) => (
                <li key={pg._id}>{pg.pgName} - ₹{pg.rent}/mo</li>
              ))}
            </ul>
          )}
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2">My Roommate Posts</h2>
          {roommates.length === 0 ? (
            <p className="text-gray-600">You have not added any roommate posts yet.</p>
          ) : (
            <ul className="list-disc list-inside text-gray-700">
              {roommates.map((post) => (
                <li key={post._id}>{post.name} - ₹{post.rentShare}/mo share</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyListings;
