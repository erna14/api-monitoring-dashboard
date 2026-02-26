import { Stack, Card, Skeleton, Grid, Flex } from '@mantine/core';

export const AnalyticsPageSkeleton = () => {
  return (
    <Grid>
      <Grid.Col span={{ base: 12, md: 8 }}>
    <Card p="md" radius="md" h="100%">
      <Skeleton height={24} width={200} mb="md" />
      <Skeleton height={300} />
    </Card>
  </Grid.Col>
  <Grid.Col span={{ base: 12, md: 4 }}>
    <Card p="md" radius="md" h="100%">
      <Skeleton height={24} width={180} mb="md" />
      <Flex style={{ height: '100%', justifyContent: 'center', alignItems: 'center' }}>
        <Skeleton height={200} width={200} radius="100%" />
      </Flex>
    </Card>
  </Grid.Col>
      <Grid.Col span={{ base: 12, md: 6 }}>
        <Card p="md" radius="md">
          <Skeleton height={24} width={180} mb="md" />
          <Skeleton height={300} />
        </Card>
      </Grid.Col>
      <Grid.Col span={{ base: 12, md: 6 }}>
        <Card p="md" radius="md">
          <Skeleton height={24} width={180} mb="md" />
          <Skeleton height={300} />
        </Card>
      </Grid.Col>
      <Grid.Col span={12}>
        <Card p="md" radius="md">
          <Skeleton height={24} width={200} mb="md" />
          <Stack gap="xs">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Skeleton key={idx} height={40} />
            ))}
          </Stack>
        </Card>
      </Grid.Col>
    </Grid>
  );
};
