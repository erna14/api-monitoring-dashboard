import { Drawer, Stack, TextInput, Select, NumberInput, Button, Group, Textarea, Collapse } from '@mantine/core';
import { useForm } from '@mantine/form';
import { ADD_ENDPOINT_FORM, HTTP_METHODS, FIELD_ICONS, BODY_METHODS, BODY_TYPES, BODY_TYPE_CONTENT_TYPE, BodyType } from '../config/constants';
import { HttpMethod } from '@/utils/types';

function parseHeaders(value: string): Record<string, string> | null {
  if (!value?.trim()) return null;
  const lines = value.split('\n').filter((l) => l.trim());
  const headers: Record<string, string> = {};
  for (const line of lines) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;
    const key = line.slice(0, colonIndex).trim();
    const val = line.slice(colonIndex + 1).trim();
    if (key) headers[key] = val;
  }
  return Object.keys(headers).length > 0 ? headers : null;
}

interface AddEndpointDrawerProps {
  opened: boolean;
  onClose: () => void;
  onSubmit: (data: {
    name: string;
    url: string;
    method: HttpMethod;
    interval: number;
    bodyType?: BodyType;
    body?: string;
    headers?: Record<string, string>;
  }) => void;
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

  const showBodySection = BODY_METHODS.includes(form.values.method as HttpMethod);
  const bodyType = form.values.bodyType as BodyType;
  const showBodyInput = showBodySection && bodyType !== 'none';

  const getBodyPlaceholder = () => {
    switch (bodyType) {
      case 'json':
        return '{\n  "key": "value"\n}';
      case 'form-urlencoded':
        return 'key1=value1&key2=value2';
      case 'raw':
        return 'Your raw text content here...';
      default:
        return '';
    }
  };

  const getBodyDescription = () => {
    switch (bodyType) {
      case 'json':
        return 'Enter valid JSON';
      case 'form-urlencoded':
        return 'Enter key=value pairs separated by &';
      case 'raw':
        return 'Enter raw text content';
      default:
        return '';
    }
  };

  const handleSubmit = (values: typeof form.values) => {
    const payload: Parameters<typeof onSubmit>[0] = {
      name: values.name,
      url: values.url,
      method: values.method as HttpMethod,
      interval: typeof values.interval === 'number' ? values.interval : Number(values.interval),
    };

    // Include body and bodyType only for POST/PUT/PATCH with content
    if (showBodySection && bodyType !== 'none' && values.body?.trim()) {
      payload.bodyType = bodyType;
      payload.body = values.body;
    }

    // Include headers if provided
    const parsedHeaders = parseHeaders(values.headers);
    // Add Content-Type header based on body type if not already set
    if (showBodySection && bodyType !== 'none') {
      const contentType = BODY_TYPE_CONTENT_TYPE[bodyType];
      if (contentType) {
        const finalHeaders = parsedHeaders || {};
        if (!finalHeaders['Content-Type']) {
          finalHeaders['Content-Type'] = contentType;
        }
        payload.headers = finalHeaders;
      }
    } else if (parsedHeaders) {
      payload.headers = parsedHeaders;
    }

    onSubmit(payload);
    form.reset();
  };

  return (
    <Drawer opened={opened} onClose={onClose} title="Add New Endpoint" position="right" size="lg">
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
          <Collapse in={showBodySection}>
            <Stack gap="sm">
              <Select
                label="Body Type"
                description="Select the type of request body"
                data={BODY_TYPES}
                {...form.getInputProps('bodyType')}
              />
              <Collapse in={showBodyInput}>
                <Textarea
                  label="Request Body"
                  description={getBodyDescription()}
                  placeholder={getBodyPlaceholder()}
                  minRows={3}
                  autosize
                  maxRows={8}
                  {...form.getInputProps('body')}
                />
              </Collapse>
            </Stack>
          </Collapse>
          <Textarea
            label="Headers"
            description="Custom headers (one per line: Header-Name: value)"
            placeholder="Authorization: Bearer token&#10;X-Custom-Header: value"
            minRows={2}
            autosize
            maxRows={6}
            {...form.getInputProps('headers')}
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
