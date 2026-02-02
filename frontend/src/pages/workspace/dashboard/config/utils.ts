import { StatusUpdate } from './types';
import { RESPONSE_TIME_THRESHOLDS } from './constants';

export const getResponseTimeColor = (responseTime?: number): string => {
  if (!responseTime) return 'gray';
  
  for (const threshold of RESPONSE_TIME_THRESHOLDS) {
    if (responseTime < threshold.max) {
      return threshold.color;
    }
  }
  return 'red';
};

export const getUptimePercentage = (
  endpointId: string,
  statusHistory: Map<string, StatusUpdate[]>
): number | null => {
  const history = statusHistory.get(endpointId) || [];
  if (history.length === 0) return null;
  const upCount = history.filter((h) => h.status === 'UP').length;
  return Math.round((upCount / history.length) * 100);
};

export const getStatusCodeColor = (statusCode?: number): string => {
  if (!statusCode) return 'gray';
  if (statusCode >= 200 && statusCode < 300) return 'green';
  if (statusCode >= 300 && statusCode < 400) return 'blue';
  if (statusCode >= 400 && statusCode < 500) return 'orange';
  return 'red';
};
