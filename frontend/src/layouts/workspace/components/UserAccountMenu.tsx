import { Avatar, UnstyledButton, Menu } from '@mantine/core';
import { IconLogout, IconSettings } from '@tabler/icons-react';
import { useNavigate } from '@tanstack/react-router';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { logout } from '@/store/slices/authSlice';


const UserAccountMenu = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  return (
    <Menu withArrow withinPortal position="bottom-end" shadow="md" transitionProps={{ transition: 'pop' }} width={200}>
      <Menu.Target>
        <UnstyledButton>
          <Avatar radius="xl" size={32} color="blue">
            {user?.email?.[0]?.toUpperCase()}
          </Avatar>
        </UnstyledButton>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Label fz={13} fw={500} c="dimmed">{user?.email}</Menu.Label>

        <Menu.Divider />

        <Menu.Item leftSection={<IconSettings size={14} />} onClick={() => navigate({ to: '/settings' })}>
          Settings
        </Menu.Item>
        <Menu.Item
          leftSection={<IconLogout size={14} />} color="red"
          onClick={() => {
            dispatch(logout());
            navigate({ to: '/login' });
          }}
        >
          Logout
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  )
}

export default UserAccountMenu