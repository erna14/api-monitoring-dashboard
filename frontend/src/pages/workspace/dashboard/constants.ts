// features/dashboard/constants.ts

import {
  IconActivityHeartbeat,
  IconCheck,
  IconX,
  IconClock,
  IconPlug,
  IconLink,
  IconDatabaseOff,
} from '@tabler/icons-react';

import { HttpMethod } from './types';

/* ----------------------------------
   HTTP METHODS
----------------------------------- */

export const HTTP_METHODS: HttpMethod[] = [
  'GET',
  'POST',
  'PUT',
  'DELETE',
  'PATCH',
];

/* ----------------------------------
   RESPONSE TIME COLORS
----------------------------------- */

export const RESPONSE_TIME_THRESHOLDS = [
  { max: 200, color: 'green' },
  { max: 500, color: 'yellow' },
  { max: 1000, color: 'orange' },
  { max: Infinity, color: 'red' },
] as const;

/* ----------------------------------
   STATUS BADGE CONFIG
----------------------------------- */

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

/* ----------------------------------
   DASHBOARD STAT CARDS
----------------------------------- */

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

/* ----------------------------------
   EMPTY STATES
----------------------------------- */

export const EMPTY_STATE = {
  title: 'No endpoints yet',
  description:
    'Add your first endpoint to monitor uptime, latency, and status changes in real time.',
  icon: IconDatabaseOff,
};

/* ----------------------------------
   FORM CONFIG
----------------------------------- */

export const ADD_ENDPOINT_FORM = {
  defaults: {
    name: '',
    url: '',
    method: 'GET' as HttpMethod,
    interval: 30,
  },
  interval: {
    min: 10,
    max: 3600,
  },
};

/* ----------------------------------
   FIELD ICONS
----------------------------------- */

export const FIELD_ICONS = {
  name: IconPlug,
  url: IconLink,
  interval: IconClock,
};
