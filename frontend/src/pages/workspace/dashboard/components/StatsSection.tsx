import { Grid, Card, Skeleton, Text, Flex, ThemeIcon, Group } from '@mantine/core';
import { IconDatabaseOff } from '@tabler/icons-react';
import { DashboardStats } from '@/pages/workspace/dashboard/types';
import { DASHBOARD_STATS_CARDS } from '@/pages/workspace/dashboard/constants';
import StatsCard from './StatsCard';

interface StatsSectionProps {
  isLoading: boolean;
  stats: DashboardStats;
  endpointsCount: number;
}

export const StatsSection = ({ isLoading, stats, endpointsCount }: StatsSectionProps) => {
  if (isLoading) {
    return (
      <Grid>
        {Array.from({ length: 4 }).map((_, idx) => (
          <Grid.Col key={idx} span={{ base: 12, sm: 6, lg: 3 }}>
            <Card>
              <Group justify="space-between">
                <Skeleton height={14} width="60%" radius="sm" />
                <Skeleton height={28} width={28} radius="sm" />
              </Group>
              <Skeleton height={28} width="50%" radius="sm" style={{ marginTop: '0.5rem' }} />
            </Card>
          </Grid.Col>
        ))}
      </Grid>
    );
  }

  if (endpointsCount === 0) {
    return (
      <Card padding="lg" radius="md">
        <Flex justify="space-between" align="center" direction="row" wrap="nowrap">
          <div>
            <Text fw={600} size="sm">
              No endpoints yet
            </Text>
            <Text size="sm" c="dimmed">
              Add your first endpoint to see uptime, latency, and status here.
            </Text>
          </div>
          <ThemeIcon size={44} radius="md" variant="light" color="blue">
            <IconDatabaseOff size={22} />
          </ThemeIcon>
        </Flex>
      </Card>
    );
  }

  return (
    <Grid>
      {DASHBOARD_STATS_CARDS.map((card) => {
        const value = stats[card.key as keyof DashboardStats];
        return (
          <Grid.Col key={card.key} span={{ base: 12, sm: 6, lg: 3 }}>
            <StatsCard
              title={card.title}
              value={typeof value === 'number' ? value : 0}
              icon={<card.icon size={20} />}
              color={card.color}
            />
          </Grid.Col>
        );
      })}
    </Grid>
  );
};
