import { Card, Title, Text } from '@mantine/core';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

interface StatusDistributionItem {
  name: string;
  value: number;
  color: string;
}

interface StatusDistributionChartProps {
  data: StatusDistributionItem[];
}

export const StatusDistributionChart = ({ data }: StatusDistributionChartProps) => {
  return (
    <Card p="md" radius="md" h="100%">
      <Title order={4} mb="md">Status Distribution</Title>
      {data.length > 0 ? (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
              outerRadius={80}
              fill="#33a7b3"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      ) : (
        <Text c="dimmed" ta="center" mt="xl">
          No status data
        </Text>
      )}
    </Card>
  );
};
