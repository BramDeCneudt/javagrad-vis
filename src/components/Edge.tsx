import { Line } from 'react-konva';

interface EdgeProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  stroke?: string;
  strokeWidth?: number;
  opacity?: number;
}

const Edge = ({
  x1,
  y1,
  x2,
  y2,
  stroke = '#888',
  strokeWidth = 1.5,
  opacity = 1,
}: EdgeProps) => {
  return (
    <Line
      points={[x1, y1, x2, y2]}
      stroke={stroke}
      strokeWidth={strokeWidth}
      opacity={opacity}
      lineCap="round"
    />
  );
};

export default Edge;
