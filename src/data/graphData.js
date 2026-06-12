export const initialNodes = [
  {
    id: "1",
    position: { x: 100, y: 200 },
    data: { label: "AI Engineer" }
  },

  {
    id: "2",
    position: { x: 400, y: 100 },
    data: { label: "ML Engineer" }
  },

  {
    id: "3",
    position: { x: 400, y: 300 },
    data: { label: "Data Scientist" }
  },

  {
    id: "4",
    position: { x: 700, y: 200 },
    data: { label: "Product Manager" }
  },

  {
    id: "5",
    position: { x: 1000, y: 200 },
    data: { label: "Startup Founder" }
  }
];

export const initialEdges = [
  {
    id: "e1-2",
    source: "1",
    target: "2"
  },

  {
    id: "e1-3",
    source: "1",
    target: "3"
  },

  {
    id: "e2-4",
    source: "2",
    target: "4"
  },

  {
    id: "e4-5",
    source: "4",
    target: "5"
  }
];