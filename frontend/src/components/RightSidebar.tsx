import React from 'react';
import { CompareResult } from '../types';

interface RightSidebarProps {
  compare: CompareResult[];
  selected: string;
}

const algorithmNames: Record<string, string> = {
  astar: 'A* Search',
  ucs: 'Uniform Cost Search',
  bfs: 'Breadth First Search',
  dfs: 'Depth First Search',
  hill: 'Hill Climbing',
};

const RightSidebar: React.FC<RightSidebarProps> = ({
  compare,
  selected,
}) => {
  const result = compare.find(
    (item) => item.algorithm.toLowerCase() === selected.toLowerCase()
  );

  const validResults = compare.filter(
    (item) => item.path_length !== null && item.path.length > 0
  );

  const best = [...validResults].sort(
    (a, b) =>
      (a.total_cost ?? Infinity) - (b.total_cost ?? Infinity)
  )[0];

  return (
    <aside className="w-80 shrink-0 bg-card border-l border-border p-4 overflow-y-auto">

      <h2 className="text-lg font-semibold mb-4">
        Simulation Results
      </h2>

      <div className="border border-border rounded-lg p-4 mb-4">

        <p className="text-xs text-textSecondary">
          Selected Algorithm
        </p>

        <h3 className="text-primary font-semibold text-lg mt-1">
          {algorithmNames[selected] ?? selected}
        </h3>

        {result ? (
          <div className="space-y-3 mt-4 text-sm">

            <div className="flex justify-between">
              <span>Status</span>
              <span className="text-primary">
                {result.status}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Path Length</span>
              <span>{result.path_length ?? 'N/A'}</span>
            </div>

            <div className="flex justify-between">
              <span>Total Cost</span>
              <span>{result.total_cost ?? 'N/A'}</span>
            </div>

            <div className="flex justify-between">
              <span>Explored Nodes</span>
              <span>{result.explored_nodes}</span>
            </div>

            <div className="flex justify-between">
              <span>Execution Time</span>
              <span>{result.execution_ms.toFixed(2)} ms</span>
            </div>

          </div>
        ) : (
          <p className="text-sm text-textSecondary mt-4">
            Run a simulation to view results.
          </p>
        )}
      </div>

      <h2 className="font-semibold mb-3">
        Algorithm Comparison
      </h2>

      <div className="space-y-3">
        {compare.map((item) => (
          <div
            key={item.algorithm}
            className={`border rounded-lg p-3 ${
              item.algorithm.toLowerCase() === selected.toLowerCase()
                ? 'border-primary bg-primary/10'
                : 'border-border'
            }`}
          >
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-medium text-sm">
                {algorithmNames[item.algorithm.toLowerCase()] ??
                  item.algorithm}
              </h3>

              {best?.algorithm === item.algorithm && (
                <span className="text-xs text-green-500">
                  Lowest Cost
                </span>
              )}
            </div>

            <div className="space-y-2 text-xs text-textSecondary">

              <div className="flex justify-between">
                <span>Status</span>
                <span>{item.status}</span>
              </div>

              <div className="flex justify-between">
                <span>Path Length</span>
                <span>{item.path_length ?? 'N/A'}</span>
              </div>

              <div className="flex justify-between">
                <span>Total Cost</span>
                <span>{item.total_cost ?? 'N/A'}</span>
              </div>

              <div className="flex justify-between">
                <span>Explored Nodes</span>
                <span>{item.explored_nodes}</span>
              </div>

              <div className="flex justify-between">
                <span>Execution Time</span>
                <span>{item.execution_ms.toFixed(2)} ms</span>
              </div>

              <div className="w-full bg-background rounded-full h-2 mt-2">
                <div
                  className="bg-primary h-2 rounded-full transition-all"
                  style={{
                    width: `${
                      (item.explored_nodes /
                        Math.max(
                          1,
                          ...compare.map((x) => x.explored_nodes)
                        )) *
                      100
                    }%`,
                  }}
                />
              </div>

            </div>
          </div>
        ))}

        {compare.length === 0 && (
          <p className="text-sm text-textSecondary">
            No comparison data available yet.
          </p>
        )}
      </div>

      {best && (
        <div className="mt-5 border border-primary rounded-lg p-3 bg-primary/10">
          <p className="text-xs text-textSecondary">
            Lowest Cost Algorithm
          </p>

          <p className="text-primary font-semibold mt-1">
            {algorithmNames[best.algorithm.toLowerCase()] ??
              best.algorithm}
          </p>

          <p className="text-xs mt-2">
            Total cost: {best.total_cost ?? 'N/A'}
          </p>
        </div>
      )}

    </aside>
  );
};

export default RightSidebar;