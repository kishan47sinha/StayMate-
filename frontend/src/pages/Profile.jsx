import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user } = useAuth();

  if (!user) return <div className="container mx-auto px-4 py-8">Please login to view your profile.</div>;

  return (
    <div className="container mx-auto px-4 py-8 max-w-xl">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">My Profile</h1>
        <div className="space-y-2 text-gray-700">
          <p><span className="font-semibold">Email:</span> {user.email}</p>
          <p><span className="font-semibold">Verified:</span> {user.isVerified ? 'Yes' : 'No'}</p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
