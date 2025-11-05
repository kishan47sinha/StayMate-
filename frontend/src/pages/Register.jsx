import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { register } from '../services/api';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [verifyLink, setVerifyLink] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await register(email, password);
      toast.success('Registered! Check backend console for verify link');
      if (res.verifyUrl) setVerifyLink(res.verifyUrl);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <div className="bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Create account</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"/>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"/>
          </div>
          <button disabled={loading} type="submit" className="w-full py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg">{loading?'Creating...':'Register'}</button>
        </form>
        <p className="text-sm text-gray-600 mt-4">Already have an account? <Link to="/login" className="text-sky-600 underline">Login</Link></p>
        {verifyLink && (
          <div className="mt-4 p-3 rounded bg-sky-50 text-sm text-gray-700">
            Dev: Verification link (also in server console):<br/>
            <a className="text-sky-600 underline break-all" href={verifyLink}>{verifyLink}</a>
          </div>
        )}
      </div>
    </div>
  );
};

export default Register;
