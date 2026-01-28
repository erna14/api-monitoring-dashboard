import { Card, Title } from '@mantine/core';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ResponseTimeChartProps {
  data: { time: string; avg: number; min: number; max: number }[];
}

export const ResponseTimeChart = ({ data }: ResponseTimeChartProps) => {
  return (
    <Card p="md" radius="md" h="100%">
      <Title order={4} mb="md">Response Time Trends</Title>
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Area type="monotone" dataKey="avg" stroke="#33a7b3" fill="#33a7b3" fillOpacity={0.6} name="Average" />
          <Area type="monotone" dataKey="min" stroke="#66bdc6" fill="#66bdc6" fillOpacity={0.3} name="Min" />
          <Area type="monotone" dataKey="max" stroke="#0f5f65" fill="#0f5f65" fillOpacity={0.3} name="Max" />
        </AreaChart>
      </ResponsiveContainer>
    </Card>
  );
};
