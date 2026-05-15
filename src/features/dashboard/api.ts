// src/features/dashboard/api.ts
import apiClient from '../../api/client';
import { DashboardData } from './types';

export const getDashboardData = async (): Promise<DashboardData> => {
  // Mocking for now as per Stitch design values
  return {
    stats: {
      totalGiven: 42500,
      returned: 18200,
      pending: 24300,
    },
    recentActivity: [
      {
        id: '1',
        customerName: 'Rajesh Kumar',
        date: 'Oct 24, 2023 • 2:30 PM',
        amount: 1500,
        type: 'GIVEN',
      },
      {
        id: '2',
        customerName: 'Verma Kirana',
        date: 'Oct 23, 2023 • 11:15 AM',
        amount: 4200,
        type: 'GIVEN',
      },
      {
        id: '3',
        customerName: 'Anita Sharma',
        date: 'Oct 22, 2023 • 4:45 PM',
        amount: 850,
        type: 'RETURNED',
      },
    ],
  };
};
