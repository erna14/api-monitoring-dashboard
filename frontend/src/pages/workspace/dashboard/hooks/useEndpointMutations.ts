import { useMutation, useQueryClient } from '@tanstack/react-query';
import { notifications } from '@mantine/notifications';
import { apiService } from '@/services/api';
import { HttpMethod } from '@/utils/types';

import { BodyType } from '@/utils/types';

interface CreateEndpointData {
  name: string;
  url: string;
  method: HttpMethod;
  interval: number;
  bodyType?: BodyType;
  body?: string;
  headers?: Record<string, string>;
}

export const useEndpointMutations = (onCreateSuccess?: () => void) => {
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: (data: CreateEndpointData) => apiService.createEndpoint(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['endpoints'] });
      onCreateSuccess?.();
      notifications.show({
        title: 'Success',
        message: 'Endpoint created successfully',
        color: 'green',
      });
    },
    onError: (error: Error) => {
      console.error('Create endpoint error:', error);
      notifications.show({
        title: 'Error',
        message: error.message || 'Failed to create endpoint',
        color: 'red',
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => apiService.deleteEndpoint(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['endpoints'] });
      notifications.show({
        title: 'Success',
        message: 'Endpoint deleted successfully',
        color: 'green',
      });
    },
    onError: (error: Error) => {
      notifications.show({
        title: 'Error',
        message: error.message || 'Failed to delete endpoint',
        color: 'red',
      });
    },
  });

  return { createMutation, deleteMutation };
};
