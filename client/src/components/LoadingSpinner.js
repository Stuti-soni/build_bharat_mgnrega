import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-green-600 mb-4"></div>
        <p className="text-gray-600 text-lg font-medium">Loading data...</p>
        <p className="text-gray-500 text-sm mt-2">Please wait while we fetch MGNREGA information</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
