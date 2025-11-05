import { useEffect, useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { verifyEmail } from '../services/api';

const useQuery = () => new URLSearchParams(useLocation().search);

const Verify = () => {
  const query = useQuery();
  const token = query.get('token');
  const [status, setStatus] = useState('pending');

  useEffect(() => {
    const run = async () => {
      try {
        if (!token) return setStatus('missing');
        await verifyEmail(token);
        setStatus('ok');
        toast.success('Email verified');
      } catch (err) {
        setStatus('error');
        toast.error(err.response?.data?.message || 'Verification failed');
      }
    };
    run();
  }, [token]);

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <div className="bg-white rounded-lg shadow p-8 text-center">
        {status === 'pending' && <p>Verifying...</p>}
        {status === 'missing' && <p className="text-red-600">Missing token.</p>}
        {status === 'ok' && (
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Verified!</h1>
            <p className="text-gray-600 mb-4">Your email has been verified.</p>
            <Link to="/login" className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg inline-block">Go to Login</Link>
          </div>
        )}
        {status === 'error' && (
          <div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">Verification failed</h1>
            <p className="text-gray-600">Please request a new link or register again.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Verify;
