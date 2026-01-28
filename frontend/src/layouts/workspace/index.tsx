import { useState } from 'react';
import { AppShell, ScrollArea, Stack, Divider, Flex, useComputedColorScheme, useMantineTheme } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { Outlet } from '@tanstack/react-router';
import { WorkspaceHeader } from './components/WorkspaceHeader';
import { BOTTOM_NAV_ITEMS, LOGOUT_ITEM, TOP_NAV_ITEMS } from './config';
import { SidebarNavItem } from './components/SidebarNavItem';


export const WorkspaceLayout = () => {
  const [navbarOpened, setNavbarOpened] = useState(false);
  const computedColorScheme = useComputedColorScheme('light');
  const isDark = computedColorScheme === 'dark';
  const theme = useMantineTheme();
  const isMobile = useMediaQuery(`(max-width: ${theme.breakpoints.md})`);

  return (
    <AppShell
      padding="md"
      navbar={{
        width: 260,
        breakpoint: 'md',
        collapsed: { mobile: !navbarOpened },
      }}
      header={{ height: 60 }}
      styles={(theme) => ({
        header: {
          backgroundColor:
            isDark ? theme.colors.dark[7] : theme.white,
          borderBottom: `1px solid ${
            isDark ? theme.colors.dark[5] : theme.colors.gray[3]
          }`,
        },
        navbar: {
          backgroundColor:
            isDark ? theme.colors.dark[7] : theme.white,
          borderRight: `1px solid ${
            isDark ? theme.colors.dark[6] : theme.colors.gray[3]
          }`,
        },
        main: {
          backgroundColor:
            isDark ? theme.colors.dark[8] : theme.colors.gray[1],
        },
      })}
    >
      <AppShell.Header>
        <WorkspaceHeader opened={navbarOpened} toggleNavbar={() => setNavbarOpened((o) => !o)} />
      </AppShell.Header>

      <AppShell.Navbar p="md">
        <Stack h="100%">
          <ScrollArea>
            <Flex direction="column" gap="5px">
              {TOP_NAV_ITEMS.map((item) => (
                <SidebarNavItem  key={item.to} {...item} onClick={isMobile ? () => setNavbarOpened(false) : undefined} />
              ))}
            </Flex>
          </ScrollArea>

          <Stack mt="auto">
            <Divider />
            <Flex direction="column" gap="5px">
              {BOTTOM_NAV_ITEMS.map((item) => (
                <SidebarNavItem key={item.to} {...item} onClick={isMobile ? () => setNavbarOpened(false) : undefined} />
              ))}
              <SidebarNavItem {...LOGOUT_ITEM} onClick={isMobile ? () => setNavbarOpened(false) : undefined} />
            </Flex>
          </Stack>
        </Stack>
      </AppShell.Navbar>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
};
