import { useEffect, useState, useMemo } from 'react';
import type { Restaurant } from './lib/database.types';
import Header from './components/Header';
import Hero from './components/Hero';
import Filters from './components/Filters';
import RestaurantCard from './components/RestaurantCard';
import RestaurantModal from './components/RestaurantModal';
import { Loader2 } from 'lucide-react';
import restaurantsData from './data/restaurants.json';

function App() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);

  useEffect(() => {
    fetchRestaurants();
  }, []);

  async function fetchRestaurants() {
    try {
      // Sort by featured and rating
      const sorted = [...restaurantsData].sort((a, b) => {
        if (a.is_featured !== b.is_featured) {
          return a.is_featured ? -1 : 1;
        }
        return (b.rating || 0) - (a.rating || 0);
      });
      setRestaurants(sorted);
    } catch (error) {
      console.error('Error loading restaurants:', error);
    } finally {
      setLoading(false);
    }
  }

  const cities = useMemo(() => {
    const uniqueCities = [...new Set(restaurants.map(r => r.city))];
    return uniqueCities.sort();
  }, [restaurants]);

  const cuisines = useMemo(() => {
    const uniqueCuisines = [...new Set(restaurants.map(r => r.cuisine_type))];
    return uniqueCuisines.sort();
  }, [restaurants]);

  const categories = useMemo(() => {
    const uniqueCategories = [...new Set(restaurants.map(r => r.category))];
    return uniqueCategories.sort();
  }, [restaurants]);

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const matchesSearch =
        restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.cuisine_type.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        restaurant.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCity = !selectedCity || restaurant.city === selectedCity;
      const matchesCuisine = !selectedCuisine || restaurant.cuisine_type === selectedCuisine;
      const matchesCategory = !selectedCategory || restaurant.category === selectedCategory;

      return matchesSearch && matchesCity && matchesCuisine && matchesCategory;
    });
  }, [restaurants, searchQuery, selectedCity, selectedCuisine, selectedCategory]);

  const handleResetFilters = () => {
    setSelectedCity('');
    setSelectedCuisine('');
    setSelectedCategory('');
  };

  const getRestaurantFeatures = () => {
    // Features are now included in the restaurant object if needed
    return [];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="h-12 w-12 text-teal-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Hero searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <Filters
        selectedCity={selectedCity}
        selectedCuisine={selectedCuisine}
        selectedCategory={selectedCategory}
        cities={cities}
        cuisines={cuisines}
        categories={categories}
        onCityChange={setSelectedCity}
        onCuisineChange={setSelectedCuisine}
        onCategoryChange={setSelectedCategory}
        onReset={handleResetFilters}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12" id="restaurants">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {filteredRestaurants.length === restaurants.length
                ? 'All Restaurants'
                : `${filteredRestaurants.length} Restaurant${filteredRestaurants.length !== 1 ? 's' : ''} Found`}
            </h2>
            <p className="text-gray-600 mt-1">
              Explore authentic halal cuisine across Ontario
            </p>
          </div>
        </div>

        {filteredRestaurants.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-16 w-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No restaurants found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search or filters</p>
            <button
              onClick={() => {
                setSearchQuery('');
                handleResetFilters();
              }}
              className="text-teal-600 hover:text-teal-700 font-medium"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onClick={() => setSelectedRestaurant(restaurant)}
              />
            ))}
          </div>
        )}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-bold text-gray-900 mb-4">Ontario Halal Spots</h3>
              <p className="text-gray-600 text-sm">
                Your trusted guide to discovering authentic halal restaurants across Ontario.
              </p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#restaurants" className="hover:text-teal-600 transition-colors">Restaurants</a></li>
                <li><a href="#about" className="hover:text-teal-600 transition-colors">About</a></li>
                <li><a href="#contact" className="hover:text-teal-600 transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-900 mb-4">Connect</h4>
              <p className="text-gray-600 text-sm">
                Have a restaurant to suggest? Get in touch with us.
              </p>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-8 pt-8 text-center text-sm text-gray-600">
            <p>&copy; 2024 Ontario Halal Spots. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {selectedRestaurant && (
        <RestaurantModal
          restaurant={selectedRestaurant}
          features={getRestaurantFeatures(selectedRestaurant.id)}
          onClose={([]
        />
      )}
    </div>
  );
}

export default App;
