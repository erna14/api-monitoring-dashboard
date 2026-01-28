import { Card, Title, Text } from '@mantine/core';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface ResponseTimeByEndpoint {
  name: string;
  time: number;
}

interface ResponseTimeByEndpointChartProps {
  data: ResponseTimeByEndpoint[];
}

export const ResponseTimeByEndpointChart = ({ data }: ResponseTimeByEndpointChartProps) => {
  return (
    <Card p="md" radius="md" h="100%">
      <Title order={4} mb="md">Top Response Times</Title>
      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
            <YAxis />
            <Tooltip />
            <Bar dataKey="time" fill="#66bdc6" name="Response Time (ms)" />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <Text c="dimmed" ta="center" mt="xl">
          No response time data
        </Text>
      )}
    </Card>
  );
};
