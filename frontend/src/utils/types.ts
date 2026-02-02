export type EndpointStatus = 'UP' | 'DOWN';

export type BodyType = 'none' | 'json' | 'form-urlencoded' | 'raw';

export interface Endpoint {
  id: string;
  name: string;
  url: string;
  method: HttpMethod;
  interval: number;
  bodyType?: BodyType | null;
  body?: string | null;
  headers?: Record<string, string> | null;

  status?: EndpointStatus;
  responseTime?: number;
  statusCode?: number;
  lastChecked?: string;
  error?: string;
}

export interface StatusUpdate {
  endpointId: string;
  name: string;
  url: string;
  status: EndpointStatus;
  responseTime?: number;
  statusCode?: number;
  timestamp: Date;
  error?: string;
}

export type HttpMethod =
  | 'GET'
  | 'POST'
  | 'PUT'
  | 'DELETE'
  | 'PATCH';

export interface DashboardStats {
  total: number;
  up: number;
  down: number;
  unknown: number;
  avgResponseTime: number;
}
