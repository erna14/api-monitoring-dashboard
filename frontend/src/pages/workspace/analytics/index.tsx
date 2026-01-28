import { Grid } from '@mantine/core';
import { useEndpoints, useWebSocket } from '@/pages/workspace/dashboard/hooks';
import { useAnalyticsData } from './hooks';
import { ResponseTimeChart, StatusDistributionChart, UptimeChart, ResponseTimeByEndpointChart, StatusChangesTimeline, AnalyticsEmptyState } from './components';

export const AnalyticsPage = () => {
  const { data: endpoints = [] } = useEndpoints();
  const { statusHistory } = useWebSocket();
  const {responseTimeData, uptimeData, statusDistribution, responseTimeByEndpoint, statusChanges} = useAnalyticsData(endpoints, statusHistory);

  if (endpoints.length === 0) {
    return <AnalyticsEmptyState />;
  }

  return (
    <Grid>
      <Grid.Col span={{ base: 12, md: 8 }}>
        <ResponseTimeChart data={responseTimeData} />
      </Grid.Col>

      <Grid.Col span={{ base: 12, md: 4 }}>
        <StatusDistributionChart data={statusDistribution} />
      </Grid.Col>

      <Grid.Col span={{ base: 12, md: 6 }}>
        <UptimeChart data={uptimeData} />
      </Grid.Col>

      <Grid.Col span={{ base: 12, md: 6 }}>
        <ResponseTimeByEndpointChart data={responseTimeByEndpoint} />
      </Grid.Col>

      <Grid.Col span={12}>
        <StatusChangesTimeline changes={statusChanges} />
      </Grid.Col>
    </Grid>
  );
};
