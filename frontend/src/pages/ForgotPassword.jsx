import { useState } from 'react';
import toast from 'react-hot-toast';
import { requestPasswordReset } from '../services/api';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [resetLink, setResetLink] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await requestPasswordReset(email);
      toast.success(res.message || 'If the email exists, a reset link has been generated');
      if (res.resetUrl) setResetLink(res.resetUrl);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to request reset');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-md">
      <div className="bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Forgot Password</h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"/>
          </div>
          <button disabled={loading} type="submit" className="w-full py-2 bg-sky-500 hover:bg-sky-600 text-white rounded-lg">{loading?'Sending...':'Send reset link'}</button>
        </form>
        {resetLink && (
          <div className="mt-4 p-3 rounded bg-sky-50 text-sm text-gray-700">
            Dev: Reset link (also in server console):<br/>
            <a className="text-sky-600 underline break-all" href={resetLink}>{resetLink}</a>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPassword;
