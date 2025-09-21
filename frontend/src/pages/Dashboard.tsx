import React from 'react';
import { ReportGenerator } from '../components/ReportGenerator';
import { Navbar } from '../components/Navbar';

interface DashboardProps {
  userEmail?: string;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ userEmail, onLogout }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar userEmail={userEmail} onLogout={onLogout} />
      <main>
        <ReportGenerator />
      </main>
    </div>
  );
};