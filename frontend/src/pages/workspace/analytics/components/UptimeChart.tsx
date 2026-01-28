import { Card, Title, Text } from '@mantine/core';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface UptimeDataPoint {
  name: string;
  uptime: number;
  checks: number;
}

interface UptimeChartProps {
  data: UptimeDataPoint[];
}

export const UptimeChart = ({ data }: UptimeChartProps) => {
  return (
    <Card p="md" radius="md" h="100%">
      <Title order={4} mb="md">Uptime by Endpoint</Title>
      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis type="number" domain={[0, 100]} />
            <YAxis dataKey="name" type="category" width={100} />
            <Tooltip />
            <Bar dataKey="uptime" fill="#33a7b3" name="Uptime %" />
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <Text c="dimmed" ta="center" mt="xl">
          No uptime data available
        </Text>
      )}
    </Card>
  );
};
