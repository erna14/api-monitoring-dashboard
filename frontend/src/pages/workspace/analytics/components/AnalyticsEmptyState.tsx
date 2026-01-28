import { Card, Stack, Text, ThemeIcon, Button } from '@mantine/core';
import { IconActivity, IconPlus } from '@tabler/icons-react';
import { useNavigate } from '@tanstack/react-router';

export const AnalyticsEmptyState = () => {
  const navigate = useNavigate();

  return (
    <Card p="xl">
      <Stack align="center" gap="xs">
        <ThemeIcon size={48} radius="md" variant="light" color="brand">
          <IconActivity size={24} />
        </ThemeIcon>
        <Text fw={600} size="sm">
          No data available
        </Text>
        <Text size="sm" c="dimmed" ta="center">
          Add endpoints and wait for monitoring data to see analytics.
        </Text>
        <Button mt="sm" variant="light" leftSection={<IconPlus size={16} />} onClick={() => navigate({ to: '/dashboard' })}>
          Add your first endpoint
        </Button>
      </Stack>
    </Card>
  );
};
