import { Stage, Layer } from "react-konva";
import Node from "./components/Node";
import Edge from "./components/Edge";
import network from "./data/network.json";

const App = () => {
  const layers = network.layers;

  const cof = 80;

  console.log(network)

  const expandNodes = (layerIndex: number) => {
    const layerNumber = layerIndex + 1;
    const amountOfNodes = layers[layerIndex];

    const nodes = [];
    let count = 1;

    for (let nodeIndex = 1; nodeIndex <= amountOfNodes; nodeIndex++) {
      const nodeNumber = nodeIndex + 1;
      nodes.push(
        <Node
          x={layerNumber * cof}
          y={nodeNumber * cof}
          label={`${layerNumber}-${count++}`}
        />,
      );
    }
    return nodes;
  };

  const expandLines = (layerIndex: number) => {
    if (layerIndex === layers.length - 1) {
      return;
    }

    const amountOfNodes = layers[layerIndex];
    const amountOfNextNodes = layers[layerIndex + 1];
    const lines = [];
    for (let nodeIndex = 1; nodeIndex <= amountOfNodes; nodeIndex++) {
      for (
        let nextNodeIndex = 1;
        nextNodeIndex <= amountOfNextNodes;
        nextNodeIndex++
      ) {
        lines.push(
          <Edge
            x1={(layerIndex + 1) * cof}
            y1={(nodeIndex + 1) * cof}
            x2={(layerIndex + 2) * cof}
            y2={(nextNodeIndex + 1) * cof}
          />,
        );
      }
    }
    return lines;
  };

  return (
    <Stage width={window.innerWidth} height={window.innerHeight}>
      {layers.map((_, layerIndex) => (
        <Layer>
          {expandLines(layerIndex)}
          {expandNodes(layerIndex)}
        </Layer>
      ))}
    </Stage>
  );
};

export default App;
