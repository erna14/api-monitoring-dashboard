import { useState } from 'react';
import { Stack } from '@mantine/core';
import { useEndpoints, useEndpointMutations, useWebSocket, useEndpointStats } from './hooks';
import { StatsSection, EndpointsTable, AddEndpointDrawer } from './components';
import { HttpMethod } from '@/utils/types';

export const DashboardPage = () => {
  const [drawerOpened, setDrawerOpened] = useState(false);
  
  const { data: endpoints, isLoading, isFetching } = useEndpoints();
  const stats = useEndpointStats(endpoints);
  const { socketConnected, statusHistory, refreshStatus } = useWebSocket();
  const { createMutation, deleteMutation } = useEndpointMutations(() => {
    setDrawerOpened(false);
  });

  const handleAddEndpoint = (data: { name: string; url: string; method: HttpMethod; interval: number }) => {
    createMutation.mutate(data);
  };

  const handleDeleteEndpoint = (id: string) => {
    if (confirm('Are you sure you want to delete this endpoint?')) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <Stack>
      <StatsSection
        isLoading={isLoading}
        stats={stats}
        endpointsCount={endpoints.length}
      />
      
      <EndpointsTable
        endpoints={endpoints}
        isLoading={isLoading}
        isRefetching={isFetching && !isLoading}
        socketConnected={socketConnected}
        statusHistory={statusHistory}
        onRefresh={refreshStatus}
        onAdd={() => setDrawerOpened(true)}
        onDelete={handleDeleteEndpoint}
        isDeleting={deleteMutation.isPending}
      />

      <AddEndpointDrawer
        opened={drawerOpened}
        onClose={() => setDrawerOpened(false)}
        onSubmit={handleAddEndpoint}
        isLoading={createMutation.isPending}
      />
    </Stack>
  );
};
