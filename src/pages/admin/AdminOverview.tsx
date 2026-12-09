import React from 'react';
import { StudentAccountsManager } from '@/components/admin/StudentAccountsManager';

interface AdminOverviewProps {
  onNavigate?: (route: string) => void;
}

export const AdminOverview: React.FC<AdminOverviewProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 animate-in fade-in duration-200">
      <StudentAccountsManager showOverviewCards={true} onNavigate={onNavigate} />
    </div>
  );
};
