import { Card, Group, Text, Button, ActionIcon, Tooltip, Table, Center, Stack, ThemeIcon, Skeleton, Loader } from '@mantine/core';
import { IconRefresh, IconPlus, IconDatabaseOff } from '@tabler/icons-react';
import { Endpoint, StatusUpdate } from '@/pages/workspace/dashboard/types';
import { EndpointTableRow } from './EndpointTableRow';

interface EndpointsTableProps {
  endpoints: Endpoint[];
  isLoading: boolean;
  isRefetching?: boolean;
  socketConnected: boolean;
  statusHistory: Map<string, StatusUpdate[]>;
  onRefresh: () => void;
  onAdd: () => void;
  onDelete: (id: string) => void;
  isDeleting: boolean;
}

export const EndpointsTable = ({ endpoints, isLoading, isRefetching = false, socketConnected, statusHistory, onRefresh, onAdd, onDelete, isDeleting }: EndpointsTableProps) => {
  return (
    <Card>
      {isLoading ? (
        <Group justify="space-between" mb="md">
          <Skeleton height={20} width={150} />
          <Group gap="xs">
            <Skeleton height={36} width={120} radius="sm" />
            <Skeleton height={36} width={120} radius="sm" />
          </Group>
        </Group>
      ) : (
        <Group justify="space-between" mb="md">
          <Group gap="xs">
            <Text>Monitored Endpoints</Text>
            {isRefetching && <Loader size="xs" type="dots" />}
          </Group>
          <Group gap="xs">
            <Tooltip label="Refresh status" hiddenFrom="md">
              <ActionIcon
                variant="light"
                onClick={onRefresh}
                disabled={!socketConnected}
                hiddenFrom="md"
              >
                <IconRefresh size={16} />
              </ActionIcon>
            </Tooltip>
            <Tooltip label="Add new endpoint" hiddenFrom="md">
              <ActionIcon variant="filled" onClick={onAdd} hiddenFrom="md">
                <IconPlus size={16} />
              </ActionIcon>
            </Tooltip>

            <Button
              variant="light"
              leftSection={<IconRefresh size={16} />}
              onClick={onRefresh}
              disabled={!socketConnected}
              visibleFrom="md"
            >
              Refresh Status
            </Button>
            <Button leftSection={<IconPlus size={16} />} onClick={onAdd} visibleFrom="md">
              Add Endpoint
            </Button>
          </Group>
        </Group>
      )}

      {isLoading ? (
        <Stack gap="xs">
          {/* Table Header */}
          <Skeleton height={40} radius="sm" />
          
          {/* Table Rows */}
          {Array.from({ length: 5 }).map((_, idx) => (
            <Skeleton key={idx} height={56} radius="sm" />
          ))}
        </Stack>
      ) : !Array.isArray(endpoints) || endpoints.length === 0 ? (
        <Center py="xl">
          <Stack gap="xs" align="center">
            <ThemeIcon size={48} radius="md" variant="light" color="blue">
              <IconDatabaseOff size={24} />
            </ThemeIcon>
            <Text fw={600}>No endpoints to display</Text>
            <Text size="sm" c="dimmed" ta="center" maw={360}>
              Add endpoints to monitor uptime, latency, and status changes in real time.
            </Text>
            <Button mt="sm" variant="light" leftSection={<IconPlus size={16} />} onClick={onAdd}>
              Add your first endpoint
            </Button>
          </Stack>
        </Center>
      ) : (
        <Table.ScrollContainer minWidth={1500}>
          <Table stickyHeader stickyHeaderOffset={0}>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>Name</Table.Th>
                <Table.Th>URL</Table.Th>
                <Table.Th>Method</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Response Time</Table.Th>
                <Table.Th>Status Code</Table.Th>
                <Table.Th>Uptime</Table.Th>
                <Table.Th>Last Checked</Table.Th>
                <Table.Th>Actions</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {endpoints.map((endpoint) => (
                <EndpointTableRow
                  key={endpoint.id}
                  endpoint={endpoint}
                  statusHistory={statusHistory}
                  onDelete={onDelete}
                  isDeleting={isDeleting}
                />
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
      )}
    </Card>
  );
};
