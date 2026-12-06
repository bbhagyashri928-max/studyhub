import React from 'react';
import { BackButton } from '@/components/common/BackButton';
import { StudentAccountsManager } from '@/components/admin/StudentAccountsManager';

export const StudentsManagement: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center justify-between">
        <BackButton contextText="Admin > Student Accounts" />
      </div>
      <StudentAccountsManager showOverviewCards={false} />
    </div>
  );
};
