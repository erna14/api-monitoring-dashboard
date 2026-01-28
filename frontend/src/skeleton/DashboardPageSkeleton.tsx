import { Stack, Card, Grid, Skeleton, Group } from '@mantine/core';

export const DashboardPageSkeleton = () => {
  return (
    <Stack gap="md">
      {/* Stats Cards Skeleton */}
      <Grid>
        {Array.from({ length: 4 }).map((_, idx) => (
          <Grid.Col key={idx} span={{ base: 12, sm: 6, md: 3 }}>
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

      {/* Table Card Skeleton */}
      <Card p="md">
        <Group justify="space-between" mb="md">
          <Skeleton height={20} width={150} />
          <Group gap="xs">
            <Skeleton height={36} width={120} radius="sm" />
            <Skeleton height={36} width={120} radius="sm" />
          </Group>
        </Group>

        <Stack gap="xs">
          {/* Table Header */}
          <Skeleton height={40} radius="sm" />
          
          {/* Table Rows */}
          {Array.from({ length: 5 }).map((_, idx) => (
            <Skeleton key={idx} height={56} radius="sm" />
          ))}
        </Stack>
      </Card>
    </Stack>
  );
};
