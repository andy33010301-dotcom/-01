import React from 'react';
import { FoodResult } from '../types';

interface ResultCardProps {
  result: FoodResult;
}

const ResultCard: React.FC<ResultCardProps> = ({ result }) => {
  return (
    <a 
      href={result.mapsUri} 
      target="_blank" 
      rel="noopener noreferrer"
      className="block group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:-translate-y-1"
    >
      <div className="absolute top-4 right-4 z-10">
         <div className="bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-sm group-hover:bg-orange-50 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-orange-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
         </div>
      </div>
      
      <div className="h-32 bg-gradient-to-r from-orange-100 to-orange-50 flex items-center justify-center relative overflow-hidden">
         {/* Placeholder pattern since we don't have real photos from text-only grounding often */}
         <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_1px_1px,#fb923c_1px,transparent_0)] [background-size:16px_16px]"></div>
         <span className="text-4xl">🍽️</span>
      </div>

      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-1">
            {result.name}
            </h3>
        </div>
        
        <p className="text-sm text-gray-500 mb-4 line-clamp-2 h-10">
          {result.description}
        </p>

        <div className="flex items-center justify-between mt-4 border-t border-gray-50 pt-3">
             <div className="flex items-center space-x-1">
                <span className="text-xs font-medium text-orange-600 bg-orange-50 px-2 py-1 rounded-full">
                    Open Map
                </span>
             </div>
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
             </svg>
        </div>
      </div>
    </a>
  );
};

export default ResultCard;
