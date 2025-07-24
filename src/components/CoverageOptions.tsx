

import React from 'react';
import type { CoverageOption } from '../App';

interface CoverageOptionsProps {
  coverageOptions: CoverageOption[];
  toggleCoverage: (id: string) => void;
}

const CoverageOptions: React.FC<CoverageOptionsProps> = ({ coverageOptions, toggleCoverage }) => {
  return (
    <section className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Coverage Options</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {coverageOptions.map((option) => (
          <div 
            key={option.id}
            className={`border rounded-md p-4 cursor-pointer transition-all ${
              option.selected 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-blue-300'
            }`}
            onClick={() => toggleCoverage(option.id)}
          >
            <div className="flex justify-between">
              <h3 className="font-medium text-gray-800">{option.name}</h3>
              <input
                type="checkbox"
                checked={option.selected}
                onChange={() => toggleCoverage(option.id)}
                className="h-5 w-5 text-blue-600 rounded focus:ring-blue-500"
                onClick={(e) => e.stopPropagation()}  // Prevent double trigger
              />
            </div>
            <p className="text-sm text-gray-600 mt-1">{option.description}</p>
            <p className="text-blue-700 font-medium mt-2">+K{option.cost}/year</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CoverageOptions;
