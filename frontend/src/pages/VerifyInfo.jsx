const VerifyInfo = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-lg">
      <div className="bg-white rounded-lg shadow p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Email verification required</h1>
        <p className="text-gray-700">Please verify your email before creating listings. If you just registered, check the backend console for the verification link in development. After verifying, return here and try again.</p>
      </div>
    </div>
  );
};

export default VerifyInfo;
