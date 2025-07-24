// import React from 'react';
// import { DriverData } from '../App';

// interface DriverInformationProps {
//   driver: DriverData;
//   setDriver: (driver: DriverData) => void;
// }

// const DriverInformation: React.FC<DriverInformationProps> = ({ driver, setDriver }) => {
//   return (
//     <section className="bg-white rounded-lg shadow-md p-6">
//       <h2 className="text-xl font-semibold text-gray-800 mb-4">Driver Information</h2>
//
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Age
//           </label>
//           <input
//             type="number"
//             value={driver.age}
//             onChange={(e) => setDriver({...driver, age: Number(e.target.value)})}
//             min="18"
//             max="100"
//             className="w-full p-2 border border-gray-300 rounded-md"
//           />
//         </div>
//
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Years with License
//           </label>
//           <input
//             type="number"
//             value={driver.licenseYears}
//             onChange={(e) => setDriver({...driver, licenseYears: Number(e.target.value)})}
//             min="1"
//             max="80"
//             className="w-full p-2 border border-gray-300 rounded-md"
//           />
//         </div>
//
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-1">
//             Accidents (last 3 years)
//           </label>
//           <input
//             type="number"
//             value={driver.accidents}
//             onChange={(e) => setDriver({...driver, accidents: Number(e.target.value)})}
//             min="0"
//             max="10"
//             className="w-full p-2 border border-gray-300 rounded-md"
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default DriverInformation;

import React from 'react';
import type { DriverData } from '../App'; // Ensure this type is exported from App.tsx
 

interface DriverInformationProps {
  driver: DriverData;
  setDriver: (driver: DriverData) => void;
}

const DriverInformation: React.FC<DriverInformationProps> = ({ driver, setDriver }) => {
  // Handle input changes safely
  const handleChange = (field: keyof DriverData, value: string) => {
    const numericValue = value === '' ? 0 : Number(value);
    
    // Validate age range
    if (field === 'age' && (numericValue < 18 || numericValue > 100)) return;
    
    // Validate license years
    if (field === 'licenseYears' && (numericValue < 1 || numericValue > 80)) return;
    
    // Validate accidents
    if (field === 'accidents' && (numericValue < 0 || numericValue > 10)) return;
    
    setDriver({ ...driver, [field]: numericValue });
  };

  return (
    <section className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Driver Information</h2>
      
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
