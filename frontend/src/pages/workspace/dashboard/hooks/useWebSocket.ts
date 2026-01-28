import { useState, useEffect, useRef } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { notifications } from '@mantine/notifications';
import { io, Socket } from 'socket.io-client';
import { Endpoint, StatusUpdate } from '@/pages/workspace/dashboard/types';

export const useWebSocket = () => {
  const [socketConnected, setSocketConnected] = useState(false);
  const [statusHistory, setStatusHistory] = useState<Map<string, StatusUpdate[]>>(new Map());
  const socketRef = useRef<Socket | null>(null);
  const queryClient = useQueryClient();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;

    const newSocket = io('http://localhost:4000', {
      auth: { token },
    });

    socketRef.current = newSocket;

    newSocket.on('connect', () => {
      console.log('Connected to WebSocket server');
      setSocketConnected(true);
      notifications.show({
        title: 'Connected',
        message: 'Real-time monitoring is active',
        color: 'green',
      });
      newSocket.emit('request-status');
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from WebSocket server');
      setSocketConnected(false);
      notifications.show({
        title: 'Disconnected',
        message: 'Real-time monitoring is offline',
        color: 'orange',
      });
    });

    newSocket.on('connect_error', (error) => {
      console.error('WebSocket connection error:', error);
      setSocketConnected(false);
    });

    newSocket.on('api-status', (data: any) => {
      console.log('Received status update:', data);
      
      const timestamp = data.timestamp instanceof Date 
        ? data.timestamp 
        : new Date(data.timestamp || Date.now());
      
      const statusUpdate: StatusUpdate = {
        endpointId: data.endpointId,
        name: data.name,
        url: data.url,
        status: data.status,
        responseTime: data.responseTime,
        statusCode: data.statusCode,
        timestamp,
        error: data.error,
      };
      
      setStatusHistory((prev) => {
        const newHistory = new Map(prev);
        const endpointHistory = newHistory.get(statusUpdate.endpointId) || [];
        const updatedHistory = [...endpointHistory, statusUpdate].slice(-10);
        newHistory.set(statusUpdate.endpointId, updatedHistory);
        return newHistory;
      });

      queryClient.setQueryData<Endpoint[]>(['endpoints'], (old) => {
        if (!Array.isArray(old)) return [];
        
        const updated = old.map((endpoint) => {
          if (endpoint.id === statusUpdate.endpointId) {
            const previousStatus = endpoint.status;
            const newEndpoint = {
              ...endpoint,
              status: statusUpdate.status,
              responseTime: statusUpdate.responseTime,
              statusCode: statusUpdate.statusCode,
              lastChecked: timestamp.toISOString(),
              error: statusUpdate.error,
            };
            
            if (previousStatus && previousStatus !== statusUpdate.status) {
              notifications.show({
                title: `${endpoint.name} Status Changed`,
                message: `Status changed from ${previousStatus} to ${statusUpdate.status}`,
                color: statusUpdate.status === 'UP' ? 'green' : 'red',
              });
            }
            
            return newEndpoint;
          }
          return endpoint;
        });
        
        return updated;
      });
    });

    return () => {
      newSocket.close();
      socketRef.current = null;
    };
  }, [queryClient]);

  const refreshStatus = () => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('request-status');
      notifications.show({
        title: 'Status Refresh',
        message: 'Requesting latest status for all endpoints',
        color: 'blue',
      });
    }
  };

  return {
    socketConnected,
    statusHistory,
    socketRef,
    refreshStatus,
  };
};
