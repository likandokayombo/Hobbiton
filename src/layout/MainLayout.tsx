import React from 'react';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center text-blue-800 mb-8">
        Motor Insurance Quotation
      </h1>
      <div className="space-y-6">
        {children}
      </div>
    </div>
  );
};

export default MainLayout;
