import { Card, Stack, Text, SegmentedControl, ThemeIcon, useMantineColorScheme, Flex } from '@mantine/core';
import { IconSun, IconMoonStars, IconDeviceDesktop } from '@tabler/icons-react';

export const SettingsPage = () => {
  const { colorScheme, setColorScheme } = useMantineColorScheme();

  const themeOptions = [
    {
      value: 'light',
      label: (
        <Stack gap={4} align="center">
          <ThemeIcon radius="xl" color="yellow" variant="light">
            <IconSun size={16} />
          </ThemeIcon>
          <Text size="xs">Light</Text>
        </Stack>
      ),
    },
    {
      value: 'dark',
      label: (
        <Stack gap={4} align="center">
          <ThemeIcon radius="xl" color="dark" variant="light">
            <IconMoonStars size={16} />
          </ThemeIcon>
          <Text size="xs">Dark</Text>
        </Stack>
      ),
    },
    {
      value: 'auto',
      label: (
        <Stack gap={4} align="center">
          <ThemeIcon radius="xl" color="blue" variant="light">
            <IconDeviceDesktop size={16} />
          </ThemeIcon>
          <Text size="xs">Automatic</Text>
        </Stack>
      ),
    },
  ];

  return (
    <Stack>
      <Card>
        <Stack gap="sm">
          <Flex direction="column">
            <Text size="sm" fw={500}>
              Theme
            </Text>
            <Text size="xs" c="dimmed">
              Choose between light, dark, or automatic (system) appearance.
            </Text>
          </Flex>
          
          <SegmentedControl fullWidth value={colorScheme} onChange={(value) => setColorScheme(value as 'light' | 'dark' | 'auto')} data={themeOptions} />
        </Stack>
      </Card>
    </Stack>
  );
};