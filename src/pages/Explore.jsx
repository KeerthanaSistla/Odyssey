import { useEffect, useMemo, useState } from "react";

import ReactFlow from "reactflow";

import "reactflow/dist/style.css";

import CareerPanel from "../components/CareerPanel";

import { careers } from "../data/careers";

import { loadOdysseyProfile } from "../lib/odysseyProfile";
import { expandCareerGraph, seedGraphFromProfile } from "../lib/odysseyGraph";

export default function Explore() {
  const storedProfile = useMemo(() => loadOdysseyProfile(), []);

  const seeded = useMemo(() => {
    const base = seedGraphFromProfile(storedProfile);
    return base.nodes.length ? base : { nodes: seedGraphFromProfile(null).nodes, edges: [] };
  }, [storedProfile]);

  const [nodes, setNodes] = useState(seeded.nodes);
  const [edges, setEdges] = useState(seeded.edges);

  const [selectedCareer, setSelectedCareer] = useState(null);

  // Identity-aware reset on initial mount
  useEffect(() => {
    const base = seedGraphFromProfile(storedProfile);
    setNodes(base.nodes);
    setEdges(base.edges);
    setSelectedCareer(null);
  }, [storedProfile]);

  const handleNodeClick = (_, node) => {
    const info = careers[node.data.label];
    if (!info) return;

    setSelectedCareer({
      label: node.data.label,
      ...info
    });
  };

  const expandCareer = (career) => {
    if (!career?.label) return;

    // Use scaffold expansion (still driven by the static related lists).
    const current = { nodes, edges };
    const next = expandCareerGraph(current, career.label, 1);
    setNodes(next.nodes);
    setEdges(next.edges);
  };


  return (
    <div className="h-screen bg-black">

      <ReactFlow
        nodes={nodes}
        edges={edges}
        fitView
        onNodeClick={
          handleNodeClick
        }
      />

      <CareerPanel
        career={selectedCareer}
        onClose={() =>
          setSelectedCareer(
            null
          )
        }
        onExpand={
          expandCareer
        }
      />
    </div>
  );
}