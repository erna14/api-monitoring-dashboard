import { useState } from 'react';
import { useNavigate, Link } from '@tanstack/react-router';
import { TextInput, PasswordInput, Button, Text, Stack, Box } from '@mantine/core';
import { useForm } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { apiService } from '@/services/api';
import { IconAt, IconLock } from '@tabler/icons-react';
import { useAppDispatch } from '@/store/hooks';
import { login } from '@/store/slices/authSlice';

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const dispatch = useAppDispatch();

  const form = useForm({
    initialValues: {
      email: '',
      password: '',
      confirmPassword: '',
    },
  
    validate: {
      email: (value) => {
        if (!value) return 'Email is required';
        if (!/^\S+@\S+$/.test(value))
          return 'Please enter a valid email address (e.g. name@example.com)';
        return null;
      },
  
      password: (value) => {
        if (!value) return 'Password is required';
        if (value.length < 6)
          return 'Password must be at least 6 characters long';
        if (!/[A-Z]/.test(value))
          return 'Password must contain at least one uppercase letter';
        if (!/[a-z]/.test(value))
          return 'Password must contain at least one lowercase letter';
        if (!/[0-9]/.test(value))
          return 'Password must contain at least one number';
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(value))
          return 'Password must contain at least one special character';
        return null;
      },
  
      confirmPassword: (value, values) => {
        if (!value) return 'Please confirm your password';
        if (value !== values.password)
          return 'Passwords do not match';
        return null;
      },
    },
  });
  

  const handleSubmit = async (values: typeof form.values) => {
    setLoading(true);

    try {
      await apiService.register({
        email: values.email,
        password: values.password,
      });
      
      // Auto-login after registration
      const response = await apiService.login({
        email: values.email,
        password: values.password,
      });
      
      dispatch(login({ token: response.token, user: response.user }));
      notifications.show({
        title: 'Registration successful 🎉',
        message: 'Your account has been created successfully. You are now logged in and can start monitoring your services right away.',
        color: 'brand',
      });
      navigate({ to: '/dashboard' });
    } catch (err) {
      notifications.show({
        title: 'Registration failed',
        message: 'We couldn’t create your account at this time. Please check your details and try again.',
        color: 'red',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack gap="lg">
      <Box>
        <Text size="xl" fw={600}>
          Join Us Today!
        </Text>
        <Text c="dimmed" size="sm" mt={5}>
          Create your account to start monitoring your endpoints, stay ahead of downtime, and keep your services running smoothly.
        </Text>
      </Box>

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Box h={81}>
          <TextInput label="Email"  placeholder="your@email.com" leftSection={<IconAt size={16} style={{ opacity: 0.6 }} />} required {...form.getInputProps('email')} />
        </Box>
          
        <Box h={81}>
          <PasswordInput label="Password" placeholder="Your password" leftSection={<IconLock size={16} style={{ opacity: 0.6 }} />} required {...form.getInputProps('password')} />
        </Box>

        <Box h={85}>
          <PasswordInput label="Confirm Password" placeholder="Confirm your password" leftSection={<IconLock size={16} />} required {...form.getInputProps('confirmPassword')} />
        </Box>

        <Button type="submit" fullWidth loading={loading} mt="sm" >
          Register
        </Button>
      </form>

      <Text ta="center" size="sm">
        Already have an account?{' '}
        <Text component={Link} to="/login" c="brand.8" style={{ textDecoration: 'none' }}>
          Sign in
        </Text>
      </Text>
    </Stack>
  );
};
