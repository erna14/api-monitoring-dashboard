import { HttpMethod } from '@/utils/types';
import { IconActivityHeartbeat, IconCheck, IconX, IconClock, IconPlug, IconLink, IconDatabaseOff, } from '@tabler/icons-react';


export const HTTP_METHODS: HttpMethod[] = [
  'GET',
  'POST',
  'PUT',
  'DELETE',
  'PATCH',
];

export const RESPONSE_TIME_THRESHOLDS = [
  { max: 200, color: 'green' },
  { max: 500, color: 'yellow' },
  { max: 1000, color: 'orange' },
  { max: Infinity, color: 'red' },
] as const;

export const STATUS_BADGE_CONFIG = {
  UP: {
    label: 'UP',
    color: 'green',
    icon: IconCheck,
  },
  DOWN: {
    label: 'DOWN',
    color: 'red',
    icon: IconX,
  },
} as const;

export const DASHBOARD_STATS_CARDS = [
  {
    key: 'total',
    title: 'Total Endpoints',
    icon: IconActivityHeartbeat,
    color: 'blue',
  },
  {
    key: 'up',
    title: 'Online',
    icon: IconCheck,
    color: 'green',
  },
  {
    key: 'down',
    title: 'Offline',
    icon: IconX,
    color: 'red',
  },
  {
    key: 'avgResponseTime',
    title: 'Avg Response Time',
    icon: IconClock,
    color: 'grape',
  },
] as const;

export const EMPTY_STATE = {
  title: 'No endpoints yet',
  description:
    'Add your first endpoint to monitor uptime, latency, and status changes in real time.',
  icon: IconDatabaseOff,
};

export const BODY_METHODS: HttpMethod[] = ['POST', 'PUT', 'PATCH'];

export type BodyType = 'none' | 'json' | 'form-urlencoded' | 'raw' | 'binary';

export const BODY_TYPES: { value: BodyType; label: string }[] = [
  { value: 'none', label: 'None' },
  { value: 'json', label: 'JSON' },
  { value: 'form-urlencoded', label: 'Form URL Encoded' },
  { value: 'raw', label: 'Raw Text' },
  { value: 'binary', label: 'Binary / File' },
];

export const BODY_TYPE_CONTENT_TYPE: Record<BodyType, string | null> = {
  none: null,
  json: 'application/json',
  'form-urlencoded': 'application/x-www-form-urlencoded',
  raw: 'text/plain',
  binary: 'application/octet-stream',
};

export type BodyInputMode = 'text' | 'file';

export const ADD_ENDPOINT_FORM = {
  defaults: {
    name: '',
    url: '',
    method: 'GET' as HttpMethod,
    interval: 30,
    bodyType: 'none' as BodyType,
    bodyInputMode: 'text' as BodyInputMode,
    body: '',
    headers: '',
  },
  interval: {
    min: 10,
    max: 3600,
  },
};

export const FIELD_ICONS = {
  name: IconPlug,
  url: IconLink,
  interval: IconClock,
};
