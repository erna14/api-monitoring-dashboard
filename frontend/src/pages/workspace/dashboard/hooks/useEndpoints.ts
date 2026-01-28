import { useQuery } from '@tanstack/react-query';
import { apiService } from '@/services/api';
import { Endpoint } from '@/pages/workspace/dashboard/types';

export const useEndpoints = () => {
  const query = useQuery<Endpoint[]>({
    queryKey: ['endpoints'],
    queryFn: async (): Promise<Endpoint[]> => {
      const res = await apiService.getEndpoints();
      if (Array.isArray(res)) return res;
      if (res && typeof res === 'object' && Array.isArray((res as any).endpoints)) {
        return (res as any).endpoints;
      }
      return [];
    },
    staleTime: 30 * 1000, // Data is fresh for 30 seconds
    gcTime: 5 * 60 * 1000, // Cache unused data for 5 minutes
  });

  return {
    ...query,
    // isLoading is true only when there's no data and it's fetching
    // isFetching is true whenever a fetch is in progress (including background refetches)
    data: query.data ?? [],
    isLoading: query.isLoading && !query.data,
  };
};
