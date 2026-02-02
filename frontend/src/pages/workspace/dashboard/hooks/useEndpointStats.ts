import { DashboardStats, Endpoint } from '@/utils/types';
import { useMemo } from 'react';

export const useEndpointStats = (endpoints: Endpoint[]) => {
  return useMemo(() => {
    const total = endpoints.length;
    const up = endpoints.filter((e) => e.status === 'UP').length;
    const down = endpoints.filter((e) => e.status === 'DOWN').length;
    const unknown = total - up - down;
    const avgResponseTime = endpoints
      .filter((e) => e.responseTime)
      .reduce((sum, e) => sum + (e.responseTime || 0), 0) / endpoints.filter((e) => e.responseTime).length;
    
    return {
      total,
      up,
      down,
      unknown,
      avgResponseTime: Math.round(avgResponseTime) || 0,
    } as DashboardStats;
  }, [endpoints]);
};
