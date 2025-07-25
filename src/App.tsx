
import { useState, useMemo, useEffect } from 'react'; 
import axios from 'axios';
import MainLayout from './layout/MainLayout';
import VehicleDetails from './components/VehicleDetails';
import DriverInformation from './components/DriverInformation';
import CoverageOptions from './components/CoverageOptions';

// Type definitions
export type VehicleData = {
  make: string;
  model: string;
  year: number;
  class?: string;
  fuel_type?: string;
};

export type DriverData = {
  firstName: string;
  lastName: string;
  age: number;
  licenseYears: number;
  accidents: number;
};

export type CoverageOption = {
  id: string;
  name: string;
  description: string;
  cost: number;
  selected: boolean;
};

type QuoteDetails = {
  base: number;
  vehicleAdjustment: number;
  driverAdjustment: number;
  coverageTotal: number;
  finalQuote: number;
};

// Constants
const BASE_PREMIUM = 500;
const VEHICLE_AGE_RATE = 10;
const YOUNG_DRIVER_SURCHARGE = 0.3;
const NEW_DRIVER_SURCHARGE = 0.2;
const ACCIDENT_FEE = 100;

const App = () => {
  // API configuration
  const apiKey = import.meta.env.VITE_API_NINJAS_KEY;
  const apiUrl = import.meta.env.VITE_API_URL || 'https://api.api-ninjas.com/v1/cars';

  // State management
  const [vehicle, setVehicle] = useState<VehicleData | null>(null);
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [year, setYear] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState('');

  const [driver, setDriver] = useState<DriverData>({
    firstName: '',
    lastName: '',
    age: 30,
    licenseYears: 5,
    accidents: 0,
  });

  const [coverageOptions, setCoverageOptions] = useState<CoverageOption[]>([
    {
      id: 'liability',
      name: 'Liability',
      description: 'Covers damage to other vehicles and property',
      cost: 150,
      selected: true,
    },
    {
      id: 'collision',
      name: 'Collision',
      description: 'Covers damage to your vehicle in accidents',
      cost: 250,
      selected: false,
    },
    {
      id: 'comprehensive',
      name: 'Comprehensive',
      description: 'Covers non-collision incidents (theft, weather)',
      cost: 350,
      selected: false,
    },
    {
      id: 'medical',
      name: 'Medical Coverage',
      description: 'Covers medical expenses after accidents',
      cost: 100,
      selected: false,
    },
  ]);

  // Fixed: Added useEffect to validate API key on mount
  useEffect(() => {
    if (!apiKey) {
      setApiError('API key is missing. Please check your environment configuration.');
    }
  }, [apiKey]);

  // Calculate quote with detailed breakdown
  const quoteDetails: QuoteDetails = useMemo(() => {
    if (!vehicle) {
      return {
        base: 0,
        vehicleAdjustment: 0,
        driverAdjustment: 0,
        coverageTotal: 0,
        finalQuote: 0,
      };
    }

    // Base premium
    let base = BASE_PREMIUM;
    
    // Vehicle adjustments
    const currentYear = new Date().getFullYear();
    const vehicleAge = currentYear - vehicle.year;
    const vehicleAdjustment = vehicleAge * VEHICLE_AGE_RATE;
    
    // Driver adjustments
    let driverAdjustment = 0;
    if (driver.age < 25) driverAdjustment += base * YOUNG_DRIVER_SURCHARGE;
    if (driver.licenseYears < 3) driverAdjustment += base * NEW_DRIVER_SURCHARGE;
    driverAdjustment += driver.accidents * ACCIDENT_FEE;
    
    // Coverage additions
    const coverageTotal = coverageOptions.reduce(
      (total, option) => option.selected ? total + option.cost : total,
      0
    );
    
    // Final calculation
    const finalQuote = base + vehicleAdjustment + driverAdjustment + coverageTotal;
    
    return {
      base,
      vehicleAdjustment,
      driverAdjustment: Math.round(driverAdjustment),
      coverageTotal,
      finalQuote: Math.round(finalQuote),
    };
  }, [vehicle, driver, coverageOptions]);

  // Fetch vehicle data from API
  const fetchVehicleData = async () => {
    // Validate inputs
    if (!make.trim() || !model.trim()) {
      setApiError('Please enter both make and model');
      return;
    }

    // Validate API key before making request
    if (!apiKey) {
      setApiError('API configuration error. Please contact support.');
      return;
    }

    setIsLoading(true);
    setApiError('');
    setVehicle(null);

    try {
      // Make API request
      const response = await axios.get(apiUrl, {
        params: {
          make: make.trim(),
          model: model.trim(),
          year: year.trim() || undefined
        },
        headers: { 
          'X-Api-Key': apiKey
        },
        timeout: 10000
      });

      // Handle empty response
      if (!response.data?.length) {
        setApiError('No vehicle found with these details');
        return;
      }

      // Process vehicle data
      const [vehicleData] = response.data;
      setVehicle({
        make: vehicleData.make || make,
        model: vehicleData.model || model,
        year: vehicleData.year || parseInt(year) || new Date().getFullYear(),
        class: vehicleData.class,
        fuel_type: vehicleData.fuel_type,
      });
      
    } catch (error) {
      // Handle errors
      setApiError(getErrorMessage(error));
      console.error('API Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Helper function for error handling
  const getErrorMessage = (error: unknown): string => {
    if (axios.isAxiosError(error)) {
      if (error.response) {
        return `API Error: ${error.response.status} - ${
          error.response.data?.error || 
          error.response.data?.message || 
          'Unknown error'
        }`;
      }
      if (error.code === 'ECONNABORTED') {
        return 'Request timed out. Please try again.';
      }
      if (error.request) {
        return 'Network error - please check your connection';
      }
    }
    return error instanceof Error 
      ? `Request error: ${error.message}`
      : 'Unknown error occurred';
  };

  // Handle coverage selection
  const toggleCoverage = (id: string) => {
    setCoverageOptions(prev => prev.map(option => 
      option.id === id ? {...option, selected: !option.selected} : option
    ));
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        {/* Driver and Coverage sections */}
        <DriverInformation 
          driver={driver}
          setDriver={setDriver}
        />
        
        <CoverageOptions 
          coverageOptions={coverageOptions}
          toggleCoverage={toggleCoverage}
        />
        
        {/* Vehicle Details */}
        <VehicleDetails 
          make={make}
          model={model}
          year={year}
          vehicle={vehicle}
          isLoading={isLoading}
          apiError={apiError}
          setMake={setMake}
          setModel={setModel}
          setYear={setYear}
          fetchVehicleData={fetchVehicleData}
        />
        
        {/* Quote Summary */}
        {vehicle && (
          <section className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">Insurance Quote</h2>
            
            {/* Vehicle Information */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Vehicle Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="space-y-2">
                  <div className="flex">
                    <span className="w-40 text-gray-600">Make:</span>
                    <span className="font-medium">{vehicle.make}</span>
                  </div>
                  <div className="flex">
                    <span className="w-40 text-gray-600">Model:</span>
                    <span className="font-medium">{vehicle.model}</span>
                  </div>
                  <div className="flex">
                    <span className="w-40 text-gray-600">Year:</span>
                    <span className="font-medium">{vehicle.year}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {vehicle.class && (
                    <div className="flex">
                      <span className="w-40 text-gray-600">Class:</span>
                      <span className="font-medium">{vehicle.class}</span>
                    </div>
                  )}
                  {vehicle.fuel_type && (
                    <div className="flex">
                      <span className="w-40 text-gray-600">Fuel Type:</span>
                      <span className="font-medium">{vehicle.fuel_type}</span>
                    </div>
                  )}
                  <div className="flex">
                    <span className="w-40 text-gray-600">Vehicle Age:</span>
                    <span className="font-medium">
                      {new Date().getFullYear() - vehicle.year} years
                    </span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Driver Information */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Driver Information</h3>
              <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <div className="text-gray-600">First Name</div>
                    <div className="font-medium">{driver.firstName || '-'}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Last Name</div>
                    <div className="font-medium">{driver.lastName || '-'}</div>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <div className="text-gray-600">Age</div>
                    <div className="font-medium">{driver.age}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Years with License</div>
                    <div className="font-medium">{driver.licenseYears}</div>
                  </div>
                  <div>
                    <div className="text-gray-600">Accidents (last 3 years)</div>
                    <div className="font-medium">{driver.accidents}</div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Selected Coverages */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Selected Coverages</h3>
              <div className="space-y-3">
                {coverageOptions
                  .filter(option => option.selected)
                  .map(option => (
                    <div 
                      key={option.id} 
                      className="flex justify-between items-center p-4 bg-blue-50 rounded-lg border border-blue-100"
                    >
                      <div>
                        <h4 className="font-medium text-gray-800">{option.name}</h4>
                        <p className="text-sm text-gray-600">{option.description}</p>
                      </div>
                      <span className="font-bold text-blue-700">+K{option.cost}/year</span>
                    </div>
                  ))}
                
                {coverageOptions.filter(opt => opt.selected).length === 0 && (
                  <div className="text-center py-4 text-gray-500">
                    No coverages selected
                  </div>
                )}
              </div>
            </div>
            
            {/* Premium Calculation */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Premium Calculation</h3>
              <div className="bg-gray-50 rounded-lg p-5">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span>Base Premium:</span>
                    <span>K{quoteDetails.base}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>
                      Vehicle Age Adjustment ({new Date().getFullYear() - vehicle.year} years × K{VEHICLE_AGE_RATE}):
                    </span>
                    <span className="text-blue-600">+K{quoteDetails.vehicleAdjustment}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Driver Risk Factors:</span>
                    <span className="text-blue-600">+K{quoteDetails.driverAdjustment}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span>Coverage Add-ons:</span>
                    <span className="text-blue-600">+K{quoteDetails.coverageTotal}</span>
                  </div>
                  
                  <div className="border-t border-gray-300 pt-3 mt-3 flex justify-between font-bold text-lg">
                    <span>Total Annual Premium:</span>
                    <span>K{quoteDetails.finalQuote}</span>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Final Quote */}
            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white text-center">
              <h3 className="text-xl font-semibold mb-2">Your Annual Premium</h3>
              <div className="text-4xl font-bold mb-2">K{quoteDetails.finalQuote}</div>
              <p className="text-blue-100">
                Based on your vehicle, driver profile, and coverage selections
              </p>
            </div>
            
            <button 
              className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg mt-6 transition-all duration-300"
              disabled={!vehicle || quoteDetails.finalQuote === 0}
            >
              Purchase Policy Now
            </button>
          </section>
        )}
      </div>
    </MainLayout>
  )
};

export default App;