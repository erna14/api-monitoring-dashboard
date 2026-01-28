import { useState } from 'react';
import { useNavigate, Link } from '@tanstack/react-router';
import { TextInput, PasswordInput, Button, Text, Stack, Box } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { apiService } from '@/services/api';
import { IconAt, IconLock } from '@tabler/icons-react';
import { useAppDispatch } from '@/store/hooks';
import { login } from '@/store/slices/authSlice';

export const LoginPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();

  const form = useForm({
    initialValues: { email: '', password: '' },
    validate: {
      email: (value) => {
        if (!value) return 'Email is required';
        if (!/^\S+@\S+$/.test(value)) return 'Enter a valid email address';
        return null;
      },
      password: (value) => {
        if (!value) return 'Password is required';
        return null;
      },
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    setLoading(true);

    try {
      const response = await apiService.login(values);
      dispatch(login({ token: response.token, user: response.user }));
      navigate({ to: '/dashboard' });
    } catch (err) {
      notifications.show({
        title: 'Sign-in failed',
        message: 'The email or password you entered is incorrect. Please try again.',
        color: 'red',
      });      
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack gap="lg">
      <Box>
        <Text size="xl">Welcome back!</Text>
        <Text c="dimmed" size="sm" mt={5}>
          Sign in to monitor your endpoints and ensure your services stay online.
        </Text>
      </Box>

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Box h={81}> 
          <TextInput label="Email" placeholder="your@email.com" leftSection={<IconAt size={16} style={{ opacity: 0.6 }} />} required {...form.getInputProps('email')} />
        </Box>

        <Box h={85}> 
          <PasswordInput label="Password" placeholder="Your password" leftSection={<IconLock size={16} style={{ opacity: 0.6 }} />} required {...form.getInputProps('password')} />
        </Box>

        <Button type="submit" fullWidth loading={loading} mt="sm">
          Sign in
        </Button>
      </form>

      <Text ta="center" size="sm">
        Don't have an account?{' '}
        <Text component={Link} to="/register" c="brand.8" style={{ textDecoration: 'none' }}>
          Register
        </Text>
      </Text>
    </Stack>
  );
};
