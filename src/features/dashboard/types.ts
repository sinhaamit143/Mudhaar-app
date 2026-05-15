// src/features/dashboard/types.ts

export interface DashboardStats {
  totalGiven: number;
  returned: number;
  pending: number;
}

export interface RecentActivity {
  id: string;
  customerName: string;
  date: string;
  amount: number;
  type: 'GIVEN' | 'RETURNED';
}

export interface DashboardData {
  stats: DashboardStats;
  recentActivity: RecentActivity[];
}
