import { Card, Group, ThemeIcon } from "@mantine/core";
import { Text } from "@mantine/core";

interface StatsCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

const StatsCard = ({ title, value, icon, color }: StatsCardProps) => {
  return (
    <Card>
      <Group justify="space-between">
        <Text size="sm" c="dimmed">
          {title}
        </Text>
        <ThemeIcon size="md" variant='light' color={color}>
          {icon}
        </ThemeIcon>
      </Group>
      
      <Text fw={700} size="xl">
        {value}
      </Text>
    </Card>
  );
};

export default StatsCard;