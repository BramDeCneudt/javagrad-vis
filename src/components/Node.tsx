import { Circle, Text, Group } from 'react-konva';

interface NodeProps {
  x: number;
  y: number;
  radius?: number;
  label?: string;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
}

const Node = ({
  x,
  y,
  radius = 20,
  label,
  fill = '#4A90E2',
  stroke = '#2C5F8A',
  strokeWidth = 2,
}: NodeProps) => {
  return (
    <Group x={x} y={y}>
      <Circle
        radius={radius}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
      />
      {label && (
        <Text
          text={label}
          fontSize={11}
          fill="white"
          align="center"
          verticalAlign="middle"
          width={radius * 2}
          height={radius * 2}
          x={-radius}
          y={-radius}
        />
      )}
    </Group>
  );
};

export default Node;
