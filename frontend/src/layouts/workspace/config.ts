import { IconGauge, IconSettings, IconLogout, IconChartBar } from '@tabler/icons-react';

export const TOP_NAV_ITEMS = [
  {
    label: 'Dashboard',
    to: '/dashboard',
    icon: IconGauge,
  },
  {
    label: 'Analytics',
    to: '/analytics',
    icon: IconChartBar,
  },
];

export const BOTTOM_NAV_ITEMS = [
  {
    label: 'Settings',
    to: '/settings',
    icon: IconSettings,
  },
];

export const LOGOUT_ITEM = {
  label: 'Logout',
  icon: IconLogout,
};
