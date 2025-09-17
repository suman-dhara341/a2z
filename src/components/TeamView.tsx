import React, { useEffect, useRef } from "react";
import * as go from "gojs";

const TeamView: React.FC = () => {
  const diagramRef = useRef<HTMLDivElement | null>(null);
  const diagramInstance = useRef<go.Diagram | null>(null);

  useEffect(() => {
    if (!diagramRef.current) return;

    const $ = go.GraphObject.make;

    // Create Diagram
    const diagram = $(go.Diagram, diagramRef.current, {
      "undoManager.isEnabled": true,
      layout: $(go.TreeLayout, { angle: 90, layerSpacing: 40 }),
      initialAutoScale: go.Diagram.Uniform,
      "toolManager.mouseWheelBehavior": go.ToolManager.WheelZoom,
    });

    // Node template (name + contact)
    diagram.nodeTemplate = $(
      go.Node,
      "Auto",
      $(
        go.Shape,
        "RoundedRectangle",
        { strokeWidth: 0, fill: "lightblue" },
        new go.Binding("fill", "color")
      ),
      $(
        go.Panel,
        "Table",
        { margin: 8, maxSize: new go.Size(160, NaN) },
        $(
          go.TextBlock,
          {
            row: 0,
            font: "bold 14px sans-serif",
            margin: new go.Margin(0, 0, 4, 0),
          },
          new go.Binding("text", "name")
        ),
        $(
          go.TextBlock,
          { row: 1, font: "12px sans-serif", stroke: "gray" },
          new go.Binding("text", "contact", (c) => `📞 ${c}`)
        )
      )
    );

    // Link template
    diagram.linkTemplate = $(
      go.Link,
      { routing: go.Link.Orthogonal, corner: 5 },
      $(go.Shape),
      $(go.Shape, { toArrow: "Standard" })
    );

    // Demo Data with multiple children + contact numbers
    diagram.model = new go.TreeModel([
      { key: 1, name: "CEO", contact: "999-111-2222", color: "lightblue" },
      {
        key: 2,
        parent: 1,
        name: "CTO",
        contact: "888-111-2222",
        color: "lightgreen",
      },
      {
        key: 3,
        parent: 1,
        name: "CFO",
        contact: "777-111-2222",
        color: "lightcoral",
      },
      {
        key: 4,
        parent: 2,
        name: "Dev Manager",
        contact: "666-111-2222",
        color: "orange",
      },
      {
        key: 5,
        parent: 2,
        name: "QA Manager",
        contact: "555-111-2222",
        color: "pink",
      },
      {
        key: 6,
        parent: 4,
        name: "Frontend Dev",
        contact: "444-111-2222",
        color: "yellow",
      },
      {
        key: 7,
        parent: 4,
        name: "Backend Dev",
        contact: "333-111-2222",
        color: "lightyellow",
      },
      {
        key: 8,
        parent: 5,
        name: "QA Tester 1",
        contact: "222-111-2222",
        color: "lightgray",
      },
      {
        key: 9,
        parent: 5,
        name: "QA Tester 2",
        contact: "111-111-2222",
        color: "lightgray",
      },
      {
        key: 10,
        parent: 3,
        name: "Accountant",
        contact: "999-333-4444",
        color: "lightcyan",
      },
    ]);

    diagramInstance.current = diagram;

    return () => {
      if (diagramInstance.current) {
        diagramInstance.current.div = null;
        diagramInstance.current = null;
      }
    };
  }, []);

  return (
    <div>
      {/* <h2 className="text-xl font-bold mb-2">Organization Chart (GoJS)</h2> */}
      <div
        ref={diagramRef}
        style={{ width: "100%", height: "600px", border: "1px solid black" }}
      ></div>
    </div>
  );
};

export default TeamView;
