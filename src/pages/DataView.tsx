import React from 'react';

const DataView: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Data View</h1>
        <p className="text-gray-600">
          Examine data flows, structures, and integration patterns across your SAP landscape.
        </p>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Data Flow Analysis</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-green-500 pl-4 py-2">
            <h3 className="font-semibold text-gray-800">Master Data</h3>
            <p className="text-sm text-gray-600">Customer, material, and vendor master data synchronization</p>
            <div className="mt-2 flex items-center space-x-4 text-sm">
              <span className="text-gray-500">Sources: 3</span>
              <span className="text-gray-500">Targets: 5</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded">Synchronized</span>
            </div>
          </div>

          <div className="border-l-4 border-green-500 pl-4 py-2">
            <h3 className="font-semibold text-gray-800">Transactional Data</h3>
            <p className="text-sm text-gray-600">Sales orders, purchase orders, and financial transactions</p>
            <div className="mt-2 flex items-center space-x-4 text-sm">
              <span className="text-gray-500">Flows: 18</span>
              <span className="text-gray-500">Volume: High</span>
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded">Real-time</span>
            </div>
          </div>

          <div className="border-l-4 border-green-500 pl-4 py-2">
            <h3 className="font-semibold text-gray-800">Analytical Data</h3>
            <p className="text-sm text-gray-600">Business intelligence and reporting data extracts</p>
            <div className="mt-2 flex items-center space-x-4 text-sm">
              <span className="text-gray-500">Sources: 7</span>
              <span className="text-gray-500">Warehouse: BW/4HANA</span>
              <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded">Batch</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-3xl font-bold text-green-600 mb-2">24</div>
          <div className="text-gray-600">Data Flows</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-3xl font-bold text-blue-600 mb-2">8</div>
          <div className="text-gray-600">Data Sources</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-3xl font-bold text-purple-600 mb-2">15</div>
          <div className="text-gray-600">Integration APIs</div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Data Quality Metrics</h2>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">Master Data Quality</span>
              <span className="text-sm font-medium text-gray-700">92%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">Data Consistency</span>
              <span className="text-sm font-medium text-gray-700">88%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '88%' }}></div>
            </div>
          </div>
          <div>
            <div className="flex justify-between mb-1">
              <span className="text-sm font-medium text-gray-700">Integration Reliability</span>
              <span className="text-sm font-medium text-gray-700">95%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div className="bg-green-500 h-2 rounded-full" style={{ width: '95%' }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-green-50 p-6 rounded-lg border border-green-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          <svg className="inline w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Data Architecture Insights
        </h3>
        <p className="text-gray-700">
          This view helps you understand data flows and integration patterns. Monitor data quality, 
          identify bottlenecks, and ensure proper data governance across your landscape.
        </p>
      </div>
    </div>
  );
};

export default DataView;
