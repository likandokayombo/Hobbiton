
import React from 'react';
import type { DriverData } from '../App';

interface DriverInformationProps {
  driver: DriverData;
  setDriver: (driver: DriverData) => void;
}

const DriverInformation: React.FC<DriverInformationProps> = ({ driver, setDriver }) => {
  // Handle all input changes
  const handleChange = (field: keyof DriverData, value: string) => {
    // Handle numeric fields with validation
    if (field === 'age' || field === 'licenseYears' || field === 'accidents') {
      const numericValue = value === '' ? 0 : Number(value);
      
      if (field === 'age' && (numericValue < 18 || numericValue > 100)) return;
      if (field === 'licenseYears' && (numericValue < 1 || numericValue > 80)) return;
      if (field === 'accidents' && (numericValue < 0 || numericValue > 10)) return;
      
      setDriver({ ...driver, [field]: numericValue });
    } 
    // Handle string fields directly
    else {
      setDriver({ ...driver, [field]: value });
    }
  };

  return (
    <section className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Driver Information</h2>
      
      {/* Name Fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            First Name
          </label>
          <input
            type="text"
            value={driver.firstName || ''}
            onChange={(e) => handleChange('firstName', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="John"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Last Name
          </label>
          <input
            type="text"
            value={driver.lastName || ''}
            onChange={(e) => handleChange('lastName', e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            placeholder="Doe"
          />
        </div>
      </div>
      
      {/* Driver Details */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Age
          </label>
          <input
            type="number"
            value={driver.age || ''}
            onChange={(e) => handleChange('age', e.target.value)}
            min="18"
            max="100"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Years with License
          </label>
          <input
            type="number"
            value={driver.licenseYears || ''}
            onChange={(e) => handleChange('licenseYears', e.target.value)}
            min="1"
            max="80"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Accidents (last 3 years)
          </label>
          <input
            type="number"
            value={driver.accidents || ''}
            onChange={(e) => handleChange('accidents', e.target.value)}
            min="0"
            max="10"
            className="w-full p-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </section>
  );
};

export default DriverInformation;