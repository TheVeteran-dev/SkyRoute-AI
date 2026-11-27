import React, { useMemo } from 'react';

interface GridPanelProps {
  grid: number[][];
  start: [number, number];
  goal: [number, number];
  route: [number, number][];
  visited: [number, number][];
}

const GridPanel: React.FC<GridPanelProps> = ({
  grid,
  start,
  goal,
  route,
  visited,
}) => {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;

  const routeSet = useMemo(
    () => new Set(route.map(([r, c]) => `${r},${c}`)),
    [route]
  );

  const visitedSet = useMemo(
    () => new Set(visited.map(([r, c]) => `${r},${c}`)),
    [visited]
  );

  const getCellColor = (
    row: number,
    col: number,
    value: number
  ) => {
    const key = `${row},${col}`;

    if (row === start[0] && col === start[1])
      return 'bg-emerald-500';

    if (row === goal[0] && col === goal[1])
      return 'bg-amber-500';

    if (value === 1)
      return 'bg-slate-600';

    if (value === 2)
      return 'bg-red-600/70';

    if (routeSet.has(key))
      return 'bg-cyan-400';

    if (visitedSet.has(key))
      return 'bg-blue-500/30';

    if (value === 3)
      return 'bg-orange-500/40';

    return 'bg-background';
  };

  const getCellLabel = (
    row: number,
    col: number,
    value: number
  ) => {
    if (row === start[0] && col === start[1])
      return 'S';

    if (row === goal[0] && col === goal[1])
      return 'G';

    if (value === 1)
      return 'Building';

    if (value === 2)
      return 'Restricted Zone';

    if (routeSet.has(`${row},${col}`))
      return 'Route';

    if (visitedSet.has(`${row},${col}`))
      return 'Explored';

    if (value === 3)
      return 'High Cost Zone';

    return 'Free Space';
  };

  const legend = [
    { label: 'Free Space', color: 'bg-background' },
    { label: 'Building', color: 'bg-slate-600' },
    { label: 'Restricted Zone', color: 'bg-red-600/70' },
    { label: 'High Cost Zone', color: 'bg-orange-500/40' },
    { label: 'Start', color: 'bg-emerald-500' },
    { label: 'Destination', color: 'bg-amber-500' },
    { label: 'Explored Nodes', color: 'bg-blue-500/30' },
    { label: 'Drone Route', color: 'bg-cyan-400' },
  ];

  if (rows === 0 || cols === 0) {
    return (
      <div className="p-4 text-textSecondary">
        No map data available.
      </div>
    );
  }

  return (
    <section className="w-full bg-card border border-border rounded-xl p-5">

      <div className="flex justify-between items-center mb-5">
        <div>
          <h2 className="text-xl font-semibold">
            Drone Navigation Grid
          </h2>

          <p className="text-sm text-textSecondary mt-1">
            Autonomous route planning environment
          </p>
        </div>

        <span className="text-sm border border-border rounded-md px-3 py-1">
          {rows} × {cols}
        </span>
      </div>

      <div className="flex justify-center w-full">
        <div
          className="grid gap-[2px] w-full max-w-[650px]"
          style={{
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
          }}
        >
          {grid.map((row, rowIndex) =>
            row.map((value, colIndex) => {
              const label = getCellLabel(
                rowIndex,
                colIndex,
                value
              );

              return (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  title={`(${rowIndex}, ${colIndex}) - ${label}`}
                  className={`
                    aspect-square
                    border border-border/40
                    rounded-sm
                    flex items-center justify-center
                    text-xs font-bold
                    transition-colors duration-200
                    hover:brightness-125
                    ${getCellColor(rowIndex, colIndex, value)}
                  `}
                >
                  {label === 'S' || label === 'G' ? (
                    <span className="text-black">
                      {label}
                    </span>
                  ) : null}

                  {label === 'Route' && (
                    <div className="w-1.5 h-1.5 bg-white rounded-full" />
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="mt-6 border-t border-border pt-4">
        <h3 className="text-sm font-semibold mb-3">
          Map Legend
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {legend.map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-2"
            >
              <div
                className={`w-4 h-4 rounded-sm border border-border ${item.color}`}
              />

              <span className="text-xs text-textSecondary">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">

        <div className="border border-border rounded-lg p-3">
          <p className="text-xs text-textSecondary">
            Start Position
          </p>
          <p className="font-semibold text-emerald-500 mt-1">
            ({start[0]}, {start[1]})
          </p>
        </div>

        <div className="border border-border rounded-lg p-3">
          <p className="text-xs text-textSecondary">
            Destination
          </p>
          <p className="font-semibold text-amber-500 mt-1">
            ({goal[0]}, {goal[1]})
          </p>
        </div>

        <div className="border border-border rounded-lg p-3">
          <p className="text-xs text-textSecondary">
            Route Steps
          </p>
          <p className="font-semibold text-cyan-400 mt-1">
            {Math.max(0, route.length - 1)}
          </p>
        </div>

        <div className="border border-border rounded-lg p-3">
          <p className="text-xs text-textSecondary">
            Explored Cells
          </p>
          <p className="font-semibold text-blue-400 mt-1">
            {visitedSet.size}
          </p>
        </div>

      </div>

    </section>
  );
};

export default GridPanel;