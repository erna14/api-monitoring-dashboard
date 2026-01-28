import { ActionIcon, Burger, Text, Group, useMantineColorScheme, useComputedColorScheme } from '@mantine/core';
import { IconActivityHeartbeat, IconMoonStars, IconSun } from '@tabler/icons-react';
import UserAccountMenu from './UserAccountMenu';

interface WorkspaceHeaderProps {
  opened: boolean;
  toggleNavbar: () => void;
}

export function WorkspaceHeader({ opened, toggleNavbar }: WorkspaceHeaderProps) {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light');
  const isDark = computedColorScheme === 'dark';

  const toggleColorScheme = () =>
    setColorScheme(isDark ? 'light' : 'dark');

  return (
    <Group h="100%" px="md" justify="space-between">
      <Group>
        <Burger opened={opened} onClick={toggleNavbar} hiddenFrom="md" size="sm" />
        <Group gap="xs">
          <IconActivityHeartbeat size={20} />
          <Text fw={600}>API Monitor</Text>
        </Group>
      </Group>

      <Group>
        <ActionIcon variant="light" onClick={toggleColorScheme}>
          {isDark ? <IconSun size={16} /> : <IconMoonStars size={16} />}
        </ActionIcon>
        <UserAccountMenu />
      </Group>
    </Group>
  )
}