import { Drawer, Stack, TextInput, Select, NumberInput, Button, Group } from '@mantine/core';
import { useForm } from '@mantine/form';
import { HttpMethod } from '@/pages/workspace/dashboard/types';
import { ADD_ENDPOINT_FORM, HTTP_METHODS, FIELD_ICONS } from '@/pages/workspace/dashboard/constants';

interface AddEndpointDrawerProps {
  opened: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; url: string; method: HttpMethod; interval: number }) => void;
  isLoading: boolean;
}

export const AddEndpointDrawer = ({
  opened,
  onClose,
  onSubmit,
  isLoading,
}: AddEndpointDrawerProps) => {
  const form = useForm({
    initialValues: ADD_ENDPOINT_FORM.defaults,
    validate: {
      name: (value) => (value.length < 1 ? 'Name is required' : null),
      url: (value) => {
        try {
          new URL(value);
          return null;
        } catch {
          return 'Invalid URL';
        }
      },
      interval: (value) => {
        const num = typeof value === 'number' ? value : Number(value);
        if (isNaN(num) || num < ADD_ENDPOINT_FORM.interval.min || num > ADD_ENDPOINT_FORM.interval.max) {
          return `Interval must be between ${ADD_ENDPOINT_FORM.interval.min} and ${ADD_ENDPOINT_FORM.interval.max} seconds`;
        }
        return null;
      },
    },
  });

  const handleSubmit = (values: typeof form.values) => {
    const payload = {
      ...values,
      interval: typeof values.interval === 'number' ? values.interval : Number(values.interval),
    };
    onSubmit(payload);
    form.reset();
  };

  return (
    <Drawer opened={opened} onClose={onClose} title="Add New Endpoint" position="right">
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack>
          <TextInput
            label="Name"
            placeholder="My API Endpoint"
            leftSection={<FIELD_ICONS.name size={16} style={{ opacity: 0.6 }} />}
            required
            {...form.getInputProps('name')}
          />
          <TextInput
            label="URL"
            placeholder="https://api.example.com/health"
            leftSection={<FIELD_ICONS.url size={16} style={{ opacity: 0.6 }} />}
            required
            {...form.getInputProps('url')}
          />
          <Select
            label="Method"
            description="The HTTP method to use for the endpoint"
            data={HTTP_METHODS}
            defaultValue="GET"
            required
            {...form.getInputProps('method')}
          />
          <NumberInput
            label="Check Interval (seconds)"
            description="The interval at which the endpoint will be checked"
            min={ADD_ENDPOINT_FORM.interval.min}
            max={ADD_ENDPOINT_FORM.interval.max}
            defaultValue={ADD_ENDPOINT_FORM.defaults.interval}
            leftSection={<FIELD_ICONS.interval size={16} style={{ opacity: 0.6 }} />}
            required
            {...form.getInputProps('interval')}
          />
          <Group justify="flex-end" mt="md">
            <Button variant="subtle" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" loading={isLoading}>
              Add Endpoint
            </Button>
          </Group>
        </Stack>
      </form>
    </Drawer>
  );
};
