import React from 'react';

const ProcessView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Process View</h1>
        <p className="text-gray-600">
          Analyze business processes and their implementation across your SAP landscape.
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Process Overview</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <h3 className="font-semibold text-gray-800">Order-to-Cash</h3>
            <p className="text-sm text-gray-600">End-to-end process from sales order to payment receipt</p>
            <div className="mt-2 flex items-center space-x-4 text-sm">
              <span className="text-gray-500">Systems: 4</span>
              <span className="text-gray-500">Integration Points: 12</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded">Active</span>
            </div>
          </div>

          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <h3 className="font-semibold text-gray-800">Procure-to-Pay</h3>
            <p className="text-sm text-gray-600">Procurement process from requisition to payment</p>
            <div className="mt-2 flex items-center space-x-4 text-sm">
              <span className="text-gray-500">Systems: 3</span>
              <span className="text-gray-500">Integration Points: 8</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded">Active</span>
            </div>
          </div>

          <div className="border-l-4 border-blue-500 pl-4 py-2">
            <h3 className="font-semibold text-gray-800">Record-to-Report</h3>
            <p className="text-sm text-gray-600">Financial accounting and reporting processes</p>
            <div className="mt-2 flex items-center space-x-4 text-sm">
              <span className="text-gray-500">Systems: 5</span>
              <span className="text-gray-500">Integration Points: 15</span>
              <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Review Needed</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-3xl font-bold text-blue-600 mb-2">12</div>
          <div className="text-gray-600">Total Processes</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-3xl font-bold text-green-600 mb-2">35</div>
          <div className="text-gray-600">Integration Points</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-3xl font-bold text-purple-600 mb-2">7</div>
          <div className="text-gray-600">Connected Systems</div>
        </div>
      </div>

      <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          <svg className="inline w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Process Analysis
        </h3>
        <p className="text-gray-700">
          This view provides insights into how business processes are implemented across your SAP landscape. 
          Use this information to identify process inefficiencies, redundancies, and opportunities for optimization.
        </p>
      </div>
    </div>
  );
};

export default ProcessView;
