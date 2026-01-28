import { Stack, Card, Skeleton, Group } from '@mantine/core';

export const SettingsPageSkeleton = () => {
  return (
    <Stack gap="md">
      <div>
        <Skeleton height={32} width={120} mb="xs" />
        <Skeleton height={16} width={300} />
      </div>

      <Group align="flex-start" grow>
        {/* General Settings Card */}
        <Card radius="md" padding="md">
          <Skeleton height={24} width={80} mb="sm" />
          <Skeleton height={1} mb="sm" />
          <Stack gap="sm">
            <div>
              <Skeleton height={16} width={120} mb="xs" />
              <Skeleton height={36} radius="sm" />
            </div>
            <div>
              <Skeleton height={16} width={120} mb="xs" />
              <Skeleton height={36} radius="sm" />
            </div>
          </Stack>
        </Card>

        {/* Notifications Card */}
        <Card radius="md" padding="md">
          <Skeleton height={24} width={120} mb="sm" />
          <Skeleton height={1} mb="sm" />
          <Stack gap="sm">
            <Skeleton height={20} width="80%" />
            <Skeleton height={20} width="80%" />
            <Skeleton height={20} width="80%" />
          </Stack>
        </Card>
      </Group>
    </Stack>
  );
};
