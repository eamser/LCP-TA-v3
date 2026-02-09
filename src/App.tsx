import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ProcessView from './pages/ProcessView';
import DataView from './pages/DataView';
import BestPractices from './pages/BestPractices';
import Recommendations from './pages/Recommendations';

function Navigation() {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const navLinkClass = (path: string) => {
    return `px-4 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive(path)
        ? 'bg-blue-600 text-white'
        : 'text-gray-700 hover:bg-gray-100'
    }`;
  };

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              <span className="ml-2 text-xl font-bold text-gray-900">LCP-TA</span>
            </div>
            <div className="hidden md:ml-10 md:flex md:space-x-4">
              <Link to="/" className={navLinkClass('/')}>
                Dashboard
              </Link>
              <Link to="/process-view" className={navLinkClass('/process-view')}>
                Process View
              </Link>
              <Link to="/data-view" className={navLinkClass('/data-view')}>
                Data View
              </Link>
              <Link to="/best-practices" className={navLinkClass('/best-practices')}>
                Best Practices
              </Link>
              <Link to="/recommendations" className={navLinkClass('/recommendations')}>
                Recommendations
              </Link>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/process-view" element={<ProcessView />} />
            <Route path="/data-view" element={<DataView />} />
            <Route path="/best-practices" element={<BestPractices />} />
            <Route path="/recommendations" element={<Recommendations />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
