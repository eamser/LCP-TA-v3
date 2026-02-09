import React from 'react';

const BestPractices: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Best Practices</h1>
        <p className="text-gray-600">
          Industry standards and SAP-recommended best practices for landscape architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="flex items-start mb-4">
            <div className="bg-purple-100 p-2 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="font-semibold text-gray-800 mb-2">Process Standardization</h3>
              <p className="text-sm text-gray-600">
                Standardize business processes across the organization to reduce complexity and improve efficiency.
              </p>
              <ul className="mt-3 space-y-1 text-sm text-gray-600">
                <li>• Use standard SAP business processes</li>
                <li>• Minimize custom code</li>
                <li>• Leverage best practice templates</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="flex items-start mb-4">
            <div className="bg-purple-100 p-2 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="font-semibold text-gray-800 mb-2">Data Governance</h3>
              <p className="text-sm text-gray-600">
                Implement strong data governance to ensure data quality, security, and compliance.
              </p>
              <ul className="mt-3 space-y-1 text-sm text-gray-600">
                <li>• Define master data ownership</li>
                <li>• Implement data quality rules</li>
                <li>• Establish data stewardship</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="flex items-start mb-4">
            <div className="bg-purple-100 p-2 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="font-semibold text-gray-800 mb-2">Integration Strategy</h3>
              <p className="text-sm text-gray-600">
                Use modern integration patterns and platforms for reliable, scalable connections.
              </p>
              <ul className="mt-3 space-y-1 text-sm text-gray-600">
                <li>• Adopt API-first approach</li>
                <li>• Use SAP Integration Suite</li>
                <li>• Implement event-driven architecture</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
          <div className="flex items-start mb-4">
            <div className="bg-purple-100 p-2 rounded-lg">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-4">
              <h3 className="font-semibold text-gray-800 mb-2">Cloud-First Strategy</h3>
              <p className="text-sm text-gray-600">
                Prioritize cloud solutions for scalability, innovation, and reduced total cost of ownership.
              </p>
              <ul className="mt-3 space-y-1 text-sm text-gray-600">
                <li>• Migrate to S/4HANA Cloud</li>
                <li>• Use SaaS solutions where possible</li>
                <li>• Leverage hyperscaler capabilities</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">SAP Reference Architecture</h2>
        <div className="space-y-3">
          <div className="flex items-start">
            <span className="text-2xl mr-3">📊</span>
            <div>
              <h4 className="font-semibold text-gray-800">Clean Core</h4>
              <p className="text-sm text-gray-600">Keep SAP core clean to ensure smooth upgrades and innovation adoption</p>
            </div>
          </div>
          <div className="flex items-start">
            <span className="text-2xl mr-3">🔄</span>
            <div>
              <h4 className="font-semibold text-gray-800">Digital Core</h4>
              <p className="text-sm text-gray-600">Use S/4HANA as the digital core for all business processes</p>
            </div>
          </div>
          <div className="flex items-start">
            <span className="text-2xl mr-3">🌐</span>
            <div>
              <h4 className="font-semibold text-gray-800">Composable Architecture</h4>
              <p className="text-sm text-gray-600">Build modular, composable applications using BTP services</p>
            </div>
          </div>
          <div className="flex items-start">
            <span className="text-2xl mr-3">🔐</span>
            <div>
              <h4 className="font-semibold text-gray-800">Zero Trust Security</h4>
              <p className="text-sm text-gray-600">Implement comprehensive security across all layers</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">
          <svg className="inline w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Applying Best Practices
        </h3>
        <p className="text-gray-700">
          These best practices are derived from SAP's recommended architecture patterns and industry standards. 
          Use them as a reference when comparing your current state and planning improvements.
        </p>
      </div>
    </div>
  );
};

export default BestPractices;
