export interface EtymologyNode {
  word: string;
  language: string;
  form?: string;
  meaning?: string;
  children: string[];
  sources: string[];
  node_id: string;
}

export interface Edge {
  source: string;
  target: string;
}

export interface GraphResponse {
  nodes: EtymologyNode[];
  edges: Edge[];
}

export interface WordResponse {
  word: string;
  language: string;
  etymologies: { text: string; raw?: string }[];
}
