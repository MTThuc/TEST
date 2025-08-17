import React from 'react';
import { Calculator, Compass } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Compass className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-800">3D Point Centroid Calculator</h1>
              <p className="text-sm text-slate-600">Calculate center points from 3D coordinates</p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-slate-600">
            <Calculator className="h-5 w-5" />
            <span className="text-sm font-medium">Best Fit Analysis</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;