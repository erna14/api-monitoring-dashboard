import { useMemo } from 'react';
import { Endpoint, StatusUpdate } from '@/pages/workspace/dashboard/types';

interface ResponseTimeDataPoint {
  time: string;
  avg: number;
  min: number;
  max: number;
}

interface UptimeDataPoint {
  name: string;
  uptime: number;
  checks: number;
}

interface StatusDistributionItem {
  name: string;
  value: number;
  color: string;
}

interface ResponseTimeByEndpoint {
  name: string;
  time: number;
}

interface StatusChange {
  time: string;
  endpoint: string;
  from: string;
  to: string;
}

export const useAnalyticsData = (
  endpoints: Endpoint[],
  statusHistory: Map<string, StatusUpdate[]>
) => {
  const responseTimeData = useMemo<ResponseTimeDataPoint[]>(() => {
    const data: ResponseTimeDataPoint[] = [];
    const timeMap = new Map<string, number[]>();

    statusHistory.forEach((updates) => {
      updates.forEach((update) => {
        const time = new Date(update.timestamp).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
        });
        if (update.responseTime) {
          const existing = timeMap.get(time) || [];
          existing.push(update.responseTime);
          timeMap.set(time, existing);
        }
      });
    });

    Array.from(timeMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .slice(-20)
      .forEach(([time, times]) => {
        data.push({
          time,
          avg: Math.round(times.reduce((a, b) => a + b, 0) / times.length),
          min: Math.min(...times),
          max: Math.max(...times),
        });
      });

    return data.length > 0 ? data : [{ time: 'No data', avg: 0, min: 0, max: 0 }];
  }, [statusHistory]);

  const uptimeData = useMemo<UptimeDataPoint[]>(() => {
    return endpoints
      .map((endpoint) => {
        const history = statusHistory.get(endpoint.id) || [];
        const upCount = history.filter((h) => h.status === 'UP').length;
        const uptime = history.length > 0 ? Math.round((upCount / history.length) * 100) : 0;

        return {
          name: endpoint.name.length > 15 ? endpoint.name.substring(0, 15) + '...' : endpoint.name,
          uptime,
          checks: history.length,
        };
      })
      .filter((d) => d.checks > 0);
  }, [endpoints, statusHistory]);

  const statusDistribution = useMemo<StatusDistributionItem[]>(() => {
    const distribution = {
      UP: 0,
      DOWN: 0,
      UNKNOWN: 0,
    };

    endpoints.forEach((endpoint) => {
      if (!endpoint.status) {
        distribution.UNKNOWN++;
      } else if (endpoint.status === 'UP') {
        distribution.UP++;
      } else {
        distribution.DOWN++;
      }
    });

    return [
      { name: 'Online', value: distribution.UP, color: '#33a7b3' },
      { name: 'Offline', value: distribution.DOWN, color: '#ff6b6b' },
      { name: 'Unknown', value: distribution.UNKNOWN, color: '#99d3d9' },
    ].filter((item) => item.value > 0);
  }, [endpoints]);

  const responseTimeByEndpoint = useMemo<ResponseTimeByEndpoint[]>(() => {
    return endpoints
      .filter((e) => e.responseTime)
      .map((endpoint) => ({
        name: endpoint.name.length > 12 ? endpoint.name.substring(0, 12) + '...' : endpoint.name,
        time: endpoint.responseTime || 0,
      }))
      .sort((a, b) => b.time - a.time)
      .slice(0, 10);
  }, [endpoints]);

  const statusChanges = useMemo<StatusChange[]>(() => {
    const changes: StatusChange[] = [];
    const processed = new Set<string>();

    statusHistory.forEach((updates, endpointId) => {
      const endpoint = endpoints.find((e) => e.id === endpointId);
      if (!endpoint) return;

      for (let i = 1; i < updates.length; i++) {
        const prev = updates[i - 1];
        const curr = updates[i];
        const key = `${endpointId}-${i}`;

        if (prev.status !== curr.status && !processed.has(key)) {
          processed.add(key);
          changes.push({
            time: new Date(curr.timestamp).toLocaleString(),
            endpoint: endpoint.name,
            from: prev.status,
            to: curr.status,
          });
        }
      }
    });

    return changes.slice(-10).reverse();
  }, [statusHistory, endpoints]);

  return {
    responseTimeData,
    uptimeData,
    statusDistribution,
    responseTimeByEndpoint,
    statusChanges,
  };
};
