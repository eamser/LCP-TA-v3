import React from 'react';

const Recommendations: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Recommendations</h1>
        <p className="text-gray-600">
          Actionable recommendations to improve your SAP landscape architecture based on analysis.
        </p>
      </div>

      <div className="bg-gradient-to-r from-orange-50 to-red-50 p-6 rounded-lg border border-orange-200">
        <div className="flex items-center mb-4">
          <div className="bg-red-100 p-2 rounded-lg">
            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div className="ml-4">
            <h3 className="font-semibold text-gray-800">High Priority</h3>
            <p className="text-sm text-gray-600">3 critical items require immediate attention</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-2">
                <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-0.5 rounded">High Priority</span>
                <span className="ml-2 text-sm text-gray-500">Process View</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Consolidate Duplicate Process Implementations</h3>
              <p className="text-sm text-gray-600 mb-3">
                Multiple variations of the Order-to-Cash process detected across different business units. 
                Standardizing these will reduce maintenance costs and improve process efficiency.
              </p>
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-gray-500">Impact: High</span>
                <span className="text-gray-500">Effort: Medium</span>
                <span className="text-gray-500">Timeline: 3-6 months</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-2">
                <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-0.5 rounded">High Priority</span>
                <span className="ml-2 text-sm text-gray-500">Data View</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Implement Master Data Governance</h3>
              <p className="text-sm text-gray-600 mb-3">
                Inconsistent master data across systems causing integration issues. Implement MDG solution 
                with clear ownership and data quality rules.
              </p>
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-gray-500">Impact: High</span>
                <span className="text-gray-500">Effort: High</span>
                <span className="text-gray-500">Timeline: 6-12 months</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-2">
                <span className="bg-red-100 text-red-800 text-xs font-semibold px-2.5 py-0.5 rounded">High Priority</span>
                <span className="ml-2 text-sm text-gray-500">Integration</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Replace Point-to-Point Integrations</h3>
              <p className="text-sm text-gray-600 mb-3">
                Multiple point-to-point integrations creating maintenance burden and single points of failure. 
                Migrate to SAP Integration Suite for centralized integration management.
              </p>
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-gray-500">Impact: High</span>
                <span className="text-gray-500">Effort: High</span>
                <span className="text-gray-500">Timeline: 9-12 months</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-2">
                <span className="bg-yellow-100 text-yellow-800 text-xs font-semibold px-2.5 py-0.5 rounded">Medium Priority</span>
                <span className="ml-2 text-sm text-gray-500">Technical</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Reduce Custom Code Footprint</h3>
              <p className="text-sm text-gray-600 mb-3">
                Large amount of custom code in core SAP systems hindering upgrade readiness. 
                Plan systematic reduction using SAP Cloud Platform extensions.
              </p>
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-gray-500">Impact: Medium</span>
                <span className="text-gray-500">Effort: High</span>
                <span className="text-gray-500">Timeline: 12-18 months</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-2">
                <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded">Low Priority</span>
                <span className="ml-2 text-sm text-gray-500">Optimization</span>
              </div>
              <h3 className="font-semibold text-gray-800 mb-2">Optimize Batch Job Schedule</h3>
              <p className="text-sm text-gray-600 mb-3">
                Review and optimize batch job scheduling to improve system performance during business hours.
              </p>
              <div className="flex items-center space-x-4 text-sm">
                <span className="text-gray-500">Impact: Low</span>
                <span className="text-gray-500">Effort: Low</span>
                <span className="text-gray-500">Timeline: 1-3 months</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-3xl font-bold text-red-600 mb-2">3</div>
          <div className="text-gray-600">High Priority</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-3xl font-bold text-yellow-600 mb-2">4</div>
          <div className="text-gray-600">Medium Priority</div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="text-3xl font-bold text-green-600 mb-2">5</div>
          <div className="text-gray-600">Low Priority</div>
        </div>
      </div>

      <div className="bg-orange-50 p-6 rounded-lg border border-orange-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          <svg className="inline w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Implementation Approach
        </h3>
        <p className="text-gray-700">
          Recommendations are prioritized based on business impact, technical complexity, and alignment with SAP best practices. 
          Start with high-priority items and create a phased implementation roadmap.
        </p>
      </div>
    </div>
  );
};

export default Recommendations;
