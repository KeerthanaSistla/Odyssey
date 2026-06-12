import { careers } from "../data/careers";

const CAREER_BY_TRAIT = {
  analytical: "AI Engineer",
  creativity: "Product Manager",
  leadership: "Product Manager",
  social: "Product Manager",
  risk: "Startup Founder",
  curiosity: "AI Engineer"
};

/**
 * Deterministically expands the career universe based on identity traits.
 * This is a scaffold for the Exploration Layer (AI-backed later).
 */
export function seedGraphFromProfile(profile) {
  const trait = pickTopTrait(profile);
  const seedLabel = CAREER_BY_TRAIT[trait] ?? "AI Engineer";

  const seedNode = { id: "seed", position: { x: 100, y: 200 }, data: { label: seedLabel } };

  return {
    nodes: [seedNode],
    edges: []
  };
}

function pickTopTrait(profile) {
  if (!profile?.traits) return "curiosity";
  const entries = Object.entries(profile.traits);
  return entries.sort((a, b) => b[1] - a[1])[0]?.[0] ?? "curiosity";
}

export function safeCareerInfo(label) {
  return careers[label] ?? null;
}

export function expandCareerGraph({ nodes, edges }, careerLabel, maxDepth = 1) {
  const start = nodes.find((n) => n.data.label === careerLabel);
  if (!start) return { nodes, edges };

  let nextNodes = [...nodes];
  let nextEdges = [...edges];

  // BFS-like shallow expansion (scaffold)
  let frontier = [{ label: careerLabel, depth: 0, nodeId: start.id }];

  while (frontier.length) {
    const { label, depth, nodeId } = frontier.shift();
    if (depth >= maxDepth) continue;

    const info = safeCareerInfo(label);
    if (!info?.related?.length) continue;

    info.related.forEach((relatedLabel, idx) => {
      const exists = nextNodes.some((n) => n.data.label === relatedLabel);
      if (exists) return;

      const newId = `${Date.now()}-${idx}-${relatedLabel}`;
      const parentNode = nextNodes.find((n) => n.id === nodeId);
      const baseX = parentNode?.position?.x ?? 100;
      const baseY = parentNode?.position?.y ?? 200;

      nextNodes = [
        ...nextNodes,
        {
          id: newId,
          position: {
            x: baseX + 350,
            y: baseY + idx * 150 + depth * 80
          },
          data: { label: relatedLabel }
        }
      ];

      nextEdges = [
        ...nextEdges,
        {
          id: `${nodeId}-${newId}`,
          source: nodeId,
          target: newId
        }
      ];

      frontier.push({ label: relatedLabel, depth: depth + 1, nodeId: newId });
    });
  }

  return { nodes: nextNodes, edges: nextEdges };
}

