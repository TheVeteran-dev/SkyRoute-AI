export interface GridData {
  grid: number[][];
  start: [number, number];
  goal: [number, number];
}

export interface RouteResult {
  algorithm: string;
  status: string;
  path: [number, number][];
  visited: [number, number][];
  path_length: number | null;
  total_cost: number | null;
  explored_nodes: number;
  execution_ms: number;
  animation: [number, number][];
  step_ms: number;
}

export interface CompareResult {
  algorithm: string;
  status: string;
  path: [number, number][];
  visited: [number, number][];
  path_length: number | null;
  total_cost: number | null;
  explored_nodes: number;
  execution_ms: number;
  animation: [number, number][];
  step_ms: number;
}
