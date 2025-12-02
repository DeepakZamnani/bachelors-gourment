import React from 'react';
import { ChefHat } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="bg-orange-600 p-2 rounded-lg text-white">
            <ChefHat size={24} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-gray-900 leading-tight">Bachelor's Gourmet</h1>
            <p className="text-xs text-gray-500 font-medium">Smart Cooking for Students</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;