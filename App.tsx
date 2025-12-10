import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import ResultCard from './components/ResultCard';
import RadarLoader from './components/RadarLoader';
import { searchFoodNearby } from './services/gemini';
import { Coordinates, FoodResult } from './types';

const App: React.FC = () => {
  const [location, setLocation] = useState<Coordinates | undefined>();
  const [locationError, setLocationError] = useState<string | null>(null);
  const [results, setResults] = useState<FoodResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    // Attempt to get location on mount
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (err) => {
          console.error("Location access denied or failed", err);
          setLocationError("Location access denied. Results may not be nearby.");
        }
      );
    } else {
      setLocationError("Geolocation is not supported by this browser.");
    }
  }, []);

  const handleSearch = useCallback(async (query: string) => {
    setIsSearching(true);
    setError(null);
    setResults([]);
    setHasSearched(true);

    try {
      // Add a small artificial delay to show off the cool radar animation if response is too fast
      const [data] = await Promise.all([
        searchFoodNearby(query, location),
        new Promise(resolve => setTimeout(resolve, 2000)) 
      ]);
      setResults(data);
    } catch (err: any) {
      setError(err.message || "Something went wrong while scanning.");
    } finally {
      setIsSearching(false);
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-orange-200">
      
      {/* Header */}
      <header className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
           <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.location.reload()}>
              <div className="w-8 h-8 bg-gradient-to-tr from-orange-500 to-red-500 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-orange-500/30">
                F
              </div>
              <span className="font-bold text-xl tracking-tight text-gray-800">Food<span className="text-orange-600">Radar</span></span>
           </div>
           {location ? (
             <div className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full flex items-center gap-1">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                </span>
                GPS Active
             </div>
           ) : (
             <div className="text-xs font-medium text-gray-400 bg-gray-100 px-2 py-1 rounded-full">
               GPS Inactive
             </div>
           )}
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-12 px-4 sm:px-6 max-w-5xl mx-auto flex flex-col items-center min-h-[85vh]">
        
        {/* Intro / Search Section */}
        <div className={`transition-all duration-700 ease-in-out flex flex-col items-center w-full ${hasSearched ? 'mb-8' : 'mt-20 mb-12'}`}>
          {!hasSearched && (
            <div className="text-center mb-10 max-w-2xl">
              <h1 className="text-4xl sm:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
                Find your next <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-red-600">
                   delicious meal.
                </span>
              </h1>
              <p className="text-lg text-gray-600">
                AI-powered food discovery that scans your area for the best rated spots.
              </p>
            </div>
          )}

          <SearchBar onSearch={handleSearch} isSearching={isSearching} />
          
          {locationError && !hasSearched && (
            <p className="mt-4 text-xs text-orange-400 max-w-md text-center bg-orange-50 p-2 rounded border border-orange-100">
              ⚠️ {locationError} <br/> Tip: Type your city name in the search (e.g., "Burgers in Seattle").
            </p>
          )}
        </div>

        {/* Radar Animation State */}
        {isSearching && (
          <div className="flex-1 flex flex-col items-center justify-center animate-in fade-in duration-500">
            <RadarLoader />
            <p className="text-gray-500 animate-pulse mt-4 font-medium">Analyzing local flavors...</p>
          </div>
        )}

        {/* Results State */}
        {!isSearching && hasSearched && (
          <div className="w-full animate-in slide-in-from-bottom-8 duration-700">
            
            {error ? (
               <div className="text-center py-12">
                 <div className="text-5xl mb-4">😕</div>
                 <h3 className="text-xl font-semibold text-gray-800 mb-2">Oops, radar glitch.</h3>
                 <p className="text-gray-500">{error}</p>
                 <button 
                   onClick={() => window.location.reload()}
                   className="mt-6 px-6 py-2 bg-gray-900 text-white rounded-full hover:bg-gray-800 transition-colors"
                 >
                   Reset Radar
                 </button>
               </div>
            ) : results.length > 0 ? (
              <>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <span className="text-orange-500 text-2xl">🎯</span> Radar Results
                  </h2>
                  <span className="text-sm text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-100 shadow-sm">
                    {results.length} places found
                  </span>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.map((result) => (
                    <ResultCard key={result.id} result={result} />
                  ))}
                </div>

                <div className="mt-12 p-6 bg-orange-50 rounded-2xl border border-orange-100 text-center">
                  <p className="text-gray-700 mb-4">Not what you're looking for?</p>
                  <button 
                    onClick={() => {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                        // Focus logic could go here
                    }}
                    className="text-orange-600 font-semibold hover:text-orange-700 hover:underline"
                  >
                    Try a different keyword
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-12 bg-white rounded-3xl border border-gray-100 shadow-sm">
                 <div className="text-5xl mb-4">🌵</div>
                 <h3 className="text-xl font-semibold text-gray-800 mb-2">Nothing found nearby.</h3>
                 <p className="text-gray-500 max-w-md mx-auto">
                   We scanned the area but couldn't find matches. Try broadening your search or checking your location permissions.
                 </p>
              </div>
            )}
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} Food Radar. Powered by Google Gemini & Maps.</p>
      </footer>
    </div>
  );
};

export default App;
