import { NavLink } from '@mantine/core';
import { Link, useRouterState } from '@tanstack/react-router';

interface SidebarNavItemProps {
  label: string;
  to?: string;
  icon: React.ComponentType<{ size?: string | number }>;
  color?: string;
  onClick?: () => void;
}

export function SidebarNavItem({ label, to, icon: Icon, color, onClick }: SidebarNavItemProps) {
  const router = useRouterState();
  const active = to ? router.location.pathname.startsWith(to) : false;

  if (!to) {
    return (
      <NavLink
        label={label}
        leftSection={<Icon size={16} />}
        color={color}
        style={{ borderRadius: 8 }}
        onClick={onClick}
      />
    );
  }

  return (
    <NavLink
      component={Link}
      to={to}
      label={label}
      leftSection={<Icon size={16} />}
      active={active}
      variant={active ? 'filled' : 'light'}
      color={color}
      style={{ borderRadius: 8 }}
      onClick={onClick}
    />
  );
}
