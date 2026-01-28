import { Card, Title, Text, Stack, Group, Badge } from '@mantine/core';

interface StatusChange {
  time: string;
  endpoint: string;
  from: string;
  to: string;
}

interface StatusChangesTimelineProps {
  changes: StatusChange[];
}

export const StatusChangesTimeline = ({ changes }: StatusChangesTimelineProps) => {
  return (
    <Card p="md" radius="md">
      <Title order={4} mb="md">Recent Status Changes</Title>
      {changes.length > 0 ? (
        <Stack gap="xs">
          {changes.map((change, idx) => (
            <Group
              key={idx}
              justify="space-between"
              p="xs"
              style={{ borderRadius: 4, backgroundColor: 'var(--mantine-color-gray-0)' }}
            >
              <Group gap="sm">
                <Text size="sm" fw={500}>
                  {change.endpoint}
                </Text>
                <Badge color="gray" variant="light">
                  {change.from}
                </Badge>
                <Text size="sm" c="dimmed">
                  →
                </Text>
                <Badge color={change.to === 'UP' ? 'brand' : 'red'} variant="light">
                  {change.to}
                </Badge>
              </Group>
              <Text size="xs" c="dimmed">
                {change.time}
              </Text>
            </Group>
          ))}
        </Stack>
      ) : (
        <Text c="dimmed" ta="center" py="xl">
          No status changes recorded
        </Text>
      )}
    </Card>
  );
};
