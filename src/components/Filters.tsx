import { Filter } from 'lucide-react';

interface FiltersProps {
  selectedCity: string;
  selectedCuisine: string;
  selectedCategory: string;
  cities: string[];
  cuisines: string[];
  categories: string[];
  onCityChange: (city: string) => void;
  onCuisineChange: (cuisine: string) => void;
  onCategoryChange: (category: string) => void;
  onReset: () => void;
}

export default function Filters({
  selectedCity,
  selectedCuisine,
  selectedCategory,
  cities,
  cuisines,
  categories,
  onCityChange,
  onCuisineChange,
  onCategoryChange,
  onReset,
}: FiltersProps) {
  const hasActiveFilters = selectedCity || selectedCuisine || selectedCategory;

  return (
    <div className="bg-white border-b border-gray-200 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-600" />
            <h3 className="text-lg font-semibold text-gray-900">Filter Restaurants</h3>
          </div>
          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="text-sm text-teal-600 hover:text-teal-700 font-medium"
            >
              Reset Filters
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
              City
            </label>
            <select
              id="city"
              value={selectedCity}
              onChange={(e) => onCityChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-gray-900"
            >
              <option value="">All Cities</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cuisine" className="block text-sm font-medium text-gray-700 mb-2">
              Cuisine Type
            </label>
            <select
              id="cuisine"
              value={selectedCuisine}
              onChange={(e) => onCuisineChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-gray-900"
            >
              <option value="">All Cuisines</option>
              {cuisines.map((cuisine) => (
                <option key={cuisine} value={cuisine}>
                  {cuisine}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-2">
              Restaurant Type
            </label>
            <select
              id="category"
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none text-gray-900"
            >
              <option value="">All Types</option>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
