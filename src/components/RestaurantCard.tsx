import { MapPin, Star, DollarSign, Phone, ExternalLink } from 'lucide-react';
import type { Restaurant } from '../lib/database.types';

interface RestaurantCardProps {
  restaurant: Restaurant;
  onClick: () => void;
}

export default function RestaurantCard({ restaurant, onClick }: RestaurantCardProps) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden cursor-pointer border border-gray-100 hover:border-teal-200 group"
    >
      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.image_url || 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=800'}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {restaurant.is_featured && (
          <div className="absolute top-3 right-3 bg-teal-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
            Featured
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-teal-600 transition-colors">
          {restaurant.name}
        </h3>

        <div className="flex items-center space-x-4 mb-3">
          <div className="flex items-center space-x-1">
            <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-semibold text-gray-900">{restaurant.rating?.toFixed(1)}</span>
          </div>
          <div className="flex items-center text-gray-600 text-sm">
            {restaurant.price_range}
          </div>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800">
            {restaurant.cuisine_type}
          </span>
        </div>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {restaurant.description}
        </p>

        <div className="flex items-center text-gray-500 text-sm">
          <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
          <span className="truncate">{restaurant.city}, ON</span>
        </div>
      </div>
    </div>
  );
}
