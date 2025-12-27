import { X, MapPin, Star, Phone, Globe, DollarSign, Clock } from 'lucide-react';
import type { Restaurant } from '../lib/database.types';

interface RestaurantModalProps {
  restaurant: Restaurant | null;
  features: string[];
  onClose: () => void;
}

export default function RestaurantModal({ restaurant, features, onClose }: RestaurantModalProps) {
  if (!restaurant) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-64 md:h-80">
          <img
            src={restaurant.image_url || 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=1200'}
            alt={restaurant.name}
            className="w-full h-full object-cover"
          />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors shadow-lg"
          >
            <X className="h-6 w-6 text-gray-700" />
          </button>
          {restaurant.is_featured && (
            <div className="absolute top-4 left-4 bg-teal-600 text-white text-sm font-semibold px-4 py-2 rounded-full">
              Featured Restaurant
            </div>
          )}
        </div>

        <div className="p-8">
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{restaurant.name}</h2>
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-1">
                <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                <span className="text-lg font-semibold text-gray-900">{restaurant.rating?.toFixed(1)}</span>
                <span className="text-gray-500 text-sm">(Rating)</span>
              </div>
              <div className="flex items-center text-gray-600">
                <DollarSign className="h-5 w-5" />
                <span className="font-medium">{restaurant.price_range}</span>
              </div>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-teal-100 text-teal-800">
                {restaurant.cuisine_type}
              </span>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                {restaurant.category}
              </span>
            </div>
          </div>

          <div className="prose max-w-none mb-6">
            <p className="text-gray-700 leading-relaxed">{restaurant.description}</p>
          </div>

          {features.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Features</h3>
              <div className="flex flex-wrap gap-2">
                {features.map((feature) => (
                  <span
                    key={feature}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium bg-gray-100 text-gray-800"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="border-t border-gray-200 pt-6 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>

            <div className="flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-gray-900">Address</p>
                <p className="text-gray-600">
                  {restaurant.address}
                  {restaurant.address && <br />}
                  {restaurant.city}, {restaurant.province} {restaurant.postal_code}
                </p>
              </div>
            </div>

            {restaurant.phone && (
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Phone</p>
                  <a href={`tel:${restaurant.phone}`} className="text-teal-600 hover:text-teal-700">
                    {restaurant.phone}
                  </a>
                </div>
              </div>
            )}

            {restaurant.website && (
              <div className="flex items-start space-x-3">
                <Globe className="h-5 w-5 text-teal-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-gray-900">Website</p>
                  <a
                    href={restaurant.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:text-teal-700 break-all"
                  >
                    {restaurant.website}
                  </a>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="w-full bg-teal-600 text-white py-3 rounded-lg font-semibold hover:bg-teal-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
