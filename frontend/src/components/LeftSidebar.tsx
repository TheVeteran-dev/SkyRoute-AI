import React from 'react';
import { Button } from './ui/Button';
import Select from './ui/Select';
import { Activity, Play, RefreshCw } from 'lucide-react';

interface LeftSidebarProps {
  algorithms: string[];
  selected: string;
  onSelect: (alg: string) => void;
  onRun: () => void;
  onReset: () => void;
  loading: boolean;
}

const LeftSidebar: React.FC<LeftSidebarProps> = ({
  algorithms,
  selected,
  onSelect,
  onRun,
  onReset,
  loading,
}) => {
  return (
    <aside className="w-64 bg-card border-r border-border p-4 overflow-y-auto flex flex-col gap-6">
      {/* Algorithm Selection */}
      <div className="space-y-2">
        <h2 className="text-sm font-medium text-textPrimary">Algorithm Selection</h2>
        <Select
          value={selected}
          onChange={(e) => onSelect(e.target.value)}
          className="w-full"
        >
          {algorithms.map((alg) => (
            <option key={alg} value={alg}>
              {alg.toUpperCase()}
            </option>
          ))}
        </Select>
      </div>

      {/* Simulation Controls */}
      <div className="space-y-2">
        <h2 className="text-sm font-medium text-textPrimary">Simulation Controls</h2>
        <Button
          onClick={onRun}
          disabled={loading}
          className="w-full flex items-center justify-center gap-2 bg-primary text-background hover:bg-primary/90"
        >
          <Play className="h-4 w-4" />
          Run Simulation
        </Button>
        <Button
          onClick={onReset}
          disabled={loading}
          variant="outline"
          className="w-full flex items-center justify-center gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Reset
        </Button>
      </div>
    </aside>
  );
};

export default LeftSidebar;
