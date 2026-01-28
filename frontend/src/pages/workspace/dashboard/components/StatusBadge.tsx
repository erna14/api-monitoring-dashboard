import { Badge } from '@mantine/core';
import { IconCheck, IconX } from '@tabler/icons-react';
import { Endpoint } from '@/pages/workspace/dashboard/types';

export const getStatusBadge = (endpoint: Endpoint) => {
  if (!endpoint.status) {
    return <Badge color="gray">Unknown</Badge>;
  }
  
  return endpoint.status === 'UP' ? (
    <Badge color="green" leftSection={<IconCheck size={12} />}>
      UP
    </Badge>
  ) : (
    <Badge color="red" leftSection={<IconX size={12} />}>
      DOWN
    </Badge>
  );
};
