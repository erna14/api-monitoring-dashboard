import { Flex, Box, Title, Text, Stack, Divider } from '@mantine/core';
import { Outlet } from '@tanstack/react-router';

export const AuthLayout = () => {
  return (
    <Flex h="100vh">
      <Flex flex={1} align="center" justify="center">
        <Box w={360}>
          <Outlet />
        </Box>
      </Flex>

      <Flex flex={1} bg="brand.8" c="white" visibleFrom="md" align="center" justify="center">
        <Box maw={620} px="xl">
          <Title size="h2">
            Total Visibility into Your API Health.
          </Title>

          <Text size="lg" mt="xl" c="gray.1" lh={1.5}>
            Catch downtime before your users do with real-time latency tracking and automated status alerts that keep your
            services reliable and your users satisfied.
          </Text>

          <Text size="md" mt="md" c="gray.3" lh={1.6}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna
            aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </Text>

          <Divider my="xl" color="white" opacity={0.25} />

          <Stack gap="sm">
            <Text size="md" c="gray.2">
              • Real-time endpoint monitoring
            </Text>
            <Text size="md" c="gray.2">
              • Latency, uptime, and error insights
            </Text>
            <Text size="md" c="gray.2">
              • Instant alerts when things go wrong
            </Text>
          </Stack>
        </Box>
      </Flex>
    </Flex>
  );
};
