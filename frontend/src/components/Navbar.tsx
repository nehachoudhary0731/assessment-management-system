import React from 'react';
import { FileText, LogOut, User } from 'lucide-react';

interface NavbarProps {
  userEmail?: string;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ userEmail, onLogout }) => {
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <FileText className="h-8 w-8 text-indigo-600" />
            <span className="ml-2 text-xl font-semibold text-gray-900">Assessment System</span>
          </div>
          
          <div className="flex items-center space-x-4">
            {userEmail && (
              <div className="flex items-center text-sm text-gray-700">
                <User className="h-4 w-4 mr-1" />
                {userEmail}
              </div>
            )}
            <button
              onClick={onLogout}
              className="flex items-center text-sm text-gray-700 hover:text-gray-900"
            >
              <LogOut className="h-4 w-4 mr-1" />
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};