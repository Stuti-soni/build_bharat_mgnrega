import React from 'react';

const ErrorMessage = ({ message }) => {
  return (
    <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 mb-6">
      <div className="flex items-start gap-4">
        <div className="text-4xl">⚠️</div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-red-800 mb-2">
            Data temporarily unavailable
          </h3>
          <p className="text-red-700 mb-4">{message}</p>
          <p className="text-sm text-red-600">
            We're showing cached or demo data. Please try again later or contact support if the issue persists.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;
