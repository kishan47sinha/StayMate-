import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, Sparkles, Loader2 } from 'lucide-react';
import { createPGListing } from '../services/api';
import toast from 'react-hot-toast';

const AddPGListing = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    pgName: '',
    rent: '',
    address: '',
    city: '',
    ownerName: '',
    contactNumber: '',
    amenities: {
      wifi: false,
      ac: false,
      foodAvailable: false,
      distance: ''
    },
    imageUrl: '',
    location: '',
    googleMapsLink: ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.startsWith('amenities.')) {
      const amenityKey = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        amenities: {
          ...prev.amenities,
          [amenityKey]: type === 'checkbox' ? checked : value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  // AI Feature: Generate description based on amenities
  const generateDescription = async () => {
    setAiLoading(true);
    try {
      // Simulate AI description generation based on form data
      const amenitiesList = [];
      if (formData.amenities.wifi) amenitiesList.push('Free WiFi');
      if (formData.amenities.ac) amenitiesList.push('AC rooms');
      if (formData.amenities.foodAvailable) amenitiesList.push('Food available');
      
      const distance = formData.amenities.distance ? `, ${formData.amenities.distance} from city center` : '';
      const city = formData.city || 'your area';
      const rent = formData.rent ? `at just ₹${formData.rent}/month` : '';
      
      const description = `Beautiful PG accommodation in ${city}${distance}. Well-maintained rooms ${rent} with ${amenitiesList.length > 0 ? amenitiesList.join(', ') : 'all essential amenities'}. Perfect for students and working professionals. Contact us for more details!`;
      
      // Store description in a hidden field (we could add this to the model later)
      toast.success('AI description generated!');
    } catch (error) {
      toast.error('Failed to generate description');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      console.log('Submitting form data:', formData);
      await createPGListing(formData);
      toast.success('PG Listing added successfully!');
      navigate('/pg-listings');
    } catch (error) {
      console.error('Error details:', error.response?.data || error.message);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to add PG listing';
      toast.error(`Error: ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <Building2 className="h-8 w-8 text-sky-600" />
            <h1 className="text-3xl font-bold text-gray-800">Add PG Listing</h1>
          </div>
          <button
            onClick={generateDescription}
            disabled={aiLoading}
            className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all disabled:opacity-50"
          >
            {aiLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                <span>AI Description</span>
              </>
            )}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                PG Name *
              </label>
              <input
                type="text"
                name="pgName"
                value={formData.pgName}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                placeholder="e.g., Comfortable PG for Students"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Monthly Rent (₹) *
              </label>
              <input
                type="number"
                name="rent"
                value={formData.rent}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                placeholder="e.g., 5000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Address *
              </label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                placeholder="Street address"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                City *
              </label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                placeholder="e.g., Mumbai"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Location *
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                placeholder="e.g., Andheri West"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Google Maps Link *
              </label>
              <input
                type="url"
                name="googleMapsLink"
                value={formData.googleMapsLink}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                placeholder="https://maps.google.com/..."
              />
            </div>
          </div>

          {/* Contact Information */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Contact Information</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Owner Name *
                </label>
                <input
                  type="text"
                  name="ownerName"
                  value={formData.ownerName}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Contact Number *
                </label>
                <input
                  type="tel"
                  name="contactNumber"
                  value={formData.contactNumber}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  placeholder="+91 9876543210"
                />
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Amenities</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="wifi"
                  name="amenities.wifi"
                  checked={formData.amenities.wifi}
                  onChange={handleChange}
                  className="w-5 h-5 text-sky-600 focus:ring-sky-500"
                />
                <label htmlFor="wifi" className="text-gray-700">Free WiFi</label>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="ac"
                  name="amenities.ac"
                  checked={formData.amenities.ac}
                  onChange={handleChange}
                  className="w-5 h-5 text-sky-600 focus:ring-sky-500"
                />
                <label htmlFor="ac" className="text-gray-700">Air Conditioning</label>
              </div>

              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="foodAvailable"
                  name="amenities.foodAvailable"
                  checked={formData.amenities.foodAvailable}
                  onChange={handleChange}
                  className="w-5 h-5 text-sky-600 focus:ring-sky-500"
                />
                <label htmlFor="foodAvailable" className="text-gray-700">Food Available</label>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Distance from City Center (Optional)
                </label>
                <input
                  type="text"
                  name="amenities.distance"
                  value={formData.amenities.distance}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                  placeholder="e.g., 2 km"
                />
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="border-t pt-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Image URL *
              </label>
              <input
                type="url"
                name="imageUrl"
                value={formData.imageUrl}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
                placeholder="https://images.unsplash.com/photo-..."
              />
              <p className="mt-1 text-sm text-gray-500">
                Tip: Use direct Unsplash URLs like https://images.unsplash.com/photo-xxxxx
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-end space-x-4 pt-4 border-t">
            <button
              type="button"
              onClick={() => navigate('/pg-listings')}
              className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors disabled:opacity-50 flex items-center space-x-2"
            >
              {loading && <Loader2 className="h-5 w-5 animate-spin" />}
              <span>{loading ? 'Adding...' : 'Add PG Listing'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPGListing;

