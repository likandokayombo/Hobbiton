import React from 'react';
import type { VehicleData } from '../App';

interface VehicleDetailsProps {
  make: string;
  model: string;
  year: string;
  vehicle: VehicleData | null;
  isLoading: boolean;
  apiError: string;
  setMake: (value: string) => void;
  setModel: (value: string) => void;
  setYear: (value: string) => void;
  fetchVehicleData: () => void;
}

const VehicleDetails: React.FC<VehicleDetailsProps> = ({
  make,
  model,
  year,
  vehicle,
  isLoading,
  apiError,
  setMake,
  setModel,
  setYear,
  fetchVehicleData
}) => {
  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchVehicleData();
  };

  return (
    <section className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Vehicle Details</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Make
            </label>
            <input
              type="text"
              value={make}
              onChange={(e) => setMake(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Toyota"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Model
            </label>
            <input
              type="text"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., Camry"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Year (optional)
            </label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              placeholder="e.g., 2020"
              min="1900"
              max={new Date().getFullYear() + 1}
            />
          </div>
        </div>
        
        <button
          type="submit"
          disabled={isLoading || !make || !model}
          className={`px-4 py-2 rounded-md text-white ${
            isLoading || !make || !model 
              ? 'bg-blue-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {isLoading ? 'Fetching Vehicle Data...' : 'Get Vehicle Details'}
        </button>
      </form>
      
      {apiError && (
        <p className="text-red-500 mt-2">{apiError}</p>
      )}
      
      {vehicle && (
        <div className="mt-4 p-4 bg-gray-100 rounded-md">
          <h3 className="font-medium text-gray-800 text-lg mb-2">Vehicle Information</h3>
          <div className="grid grid-cols-2 gap-2">
            <p className="font-medium">Make:</p>
            <p>{vehicle.make}</p>
            
            <p className="font-medium">Model:</p>
            <p>{vehicle.model}</p>
            
            <p className="font-medium">Year:</p>
            <p>{vehicle.year}</p>
            
            {vehicle.class && (
              <>
                <p className="font-medium">Class:</p>
                <p>{vehicle.class}</p>
              </>
            )}
            
            {vehicle.fuel_type && (
              <>
                <p className="font-medium">Fuel Type:</p>
                <p>{vehicle.fuel_type}</p>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default VehicleDetails;