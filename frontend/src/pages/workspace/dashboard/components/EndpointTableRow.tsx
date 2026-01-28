import { Table, Text, Badge, Group, Progress, Tooltip, RingProgress, ActionIcon } from '@mantine/core';
import { IconClock, IconTrash } from '@tabler/icons-react';
import { Endpoint, StatusUpdate } from '@/pages/workspace/dashboard/types';
import { getResponseTimeColor, getUptimePercentage, getStatusCodeColor } from '@/pages/workspace/dashboard/utils';
import { getStatusBadge } from './StatusBadge';

interface EndpointTableRowProps {
  endpoint: Endpoint;
  statusHistory: Map<string, StatusUpdate[]>;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

export const EndpointTableRow = ({
  endpoint,
  statusHistory,
  onDelete,
  isDeleting,
}: EndpointTableRowProps) => {
  const uptime = getUptimePercentage(endpoint.id, statusHistory);

  return (
    <Table.Tr>
      <Table.Td>
        <Text fw={500}>{endpoint.name}</Text>
        {endpoint.error && (
          <Text size="xs" c="red" mt={4}>
            {endpoint.error}
          </Text>
        )}
      </Table.Td>
      <Table.Td>
        <Text size="sm" c="dimmed" style={{ maxWidth: 200 }} truncate>
          {endpoint.url}
        </Text>
      </Table.Td>
      <Table.Td>
        <Badge variant="light">{endpoint.method}</Badge>
      </Table.Td>
      <Table.Td>{getStatusBadge(endpoint)}</Table.Td>
      <Table.Td>
        {endpoint.responseTime ? (
          <Group gap={4}>
            <Text size="sm" fw={500} c={getResponseTimeColor(endpoint.responseTime)}>
              {endpoint.responseTime}ms
            </Text>
            <Progress
              value={Math.min((endpoint.responseTime / 1000) * 100, 100)}
              color={getResponseTimeColor(endpoint.responseTime)}
              size="xs"
              style={{ width: 40 }}
            />
          </Group>
        ) : (
          '-'
        )}
      </Table.Td>
      <Table.Td>
        {endpoint.statusCode ? (
          <Badge color={getStatusCodeColor(endpoint.statusCode)} variant="light">
            {endpoint.statusCode}
          </Badge>
        ) : (
          '-'
        )}
      </Table.Td>
      <Table.Td>
        {uptime !== null ? (
          <Tooltip label={`${uptime}% uptime (last ${statusHistory.get(endpoint.id)?.length || 0} checks)`}>
            <RingProgress
              size={45}
              thickness={3}
              sections={[{ value: uptime, color: uptime >= 95 ? 'green' : uptime >= 80 ? 'yellow' : 'red' }]}
              label={
                <Text size="11px" ta="center" fw={700}>
                  {uptime}%
                </Text>
              }
            />
          </Tooltip>
        ) : (
          <Text size="xs" c="dimmed">
            No data
          </Text>
        )}
      </Table.Td>
      <Table.Td>
        <Group gap={4}>
          {endpoint.lastChecked && (
            <Tooltip label={new Date(endpoint.lastChecked).toLocaleString()}>
              <IconClock size={14} style={{ opacity: 0.6 }} />
            </Tooltip>
          )}
          <Text size="xs" c="dimmed">
            {endpoint.lastChecked ? new Date(endpoint.lastChecked).toLocaleTimeString() : '-'}
          </Text>
        </Group>
      </Table.Td>
      <Table.Td>
        <ActionIcon
          color="red"
          variant="light"
          onClick={() => onDelete(endpoint.id)}
          loading={isDeleting}
        >
          <IconTrash size={16} />
        </ActionIcon>
      </Table.Td>
    </Table.Tr>
  );
};
