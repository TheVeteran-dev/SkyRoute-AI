import React, { useEffect, useState } from 'react';
import axios from 'axios';
import NavBar from './components/NavBar';
import LeftSidebar from './components/LeftSidebar';
import RightSidebar from './components/RightSidebar';
import GridPanel from './components/GridPanel';
import { GridData, RouteResult, CompareResult } from './types';

const API_BASE = 'http://127.0.0.1:5000'; // backend default

const App: React.FC = () => {
  const [gridData, setGridData] = useState<GridData | null>(null);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<string>('astar');
  const [routeResult, setRouteResult] = useState<RouteResult | null>(null);
  const [compareResults, setCompareResults] = useState<CompareResult[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [statusMessage, setStatusMessage] = useState<string>('');

  // Load health (algorithms list) and initial map
  useEffect(() => {
    const fetchInit = async () => {
      try {
        const health = await axios.get(`${API_BASE}/api/health`);
        // health.data.algorithms available
        const mapResp = await axios.get(`${API_BASE}/api/map?size=20&mode=random`);
        setGridData(mapResp.data);
        setStatusMessage('Ready');
      } catch (e) {
        console.error(e);
        setStatusMessage('Error connecting to backend');
      }
    };
    fetchInit();
  }, []);

  const runSimulation = async () => {
    if (!gridData) return;
    setLoading(true);
    setStatusMessage('Running simulation...');
    try {
      const payload = {
        grid: gridData.grid,
        start: gridData.start,
        goal: gridData.goal,
        algorithm: selectedAlgorithm,
      };
      const routeResp = await axios.post(`${API_BASE}/api/route`, payload);
      setRouteResult(routeResp.data);
      // compare all algorithms
      const compareResp = await axios.post(`${API_BASE}/api/compare`, {
        grid: gridData.grid,
        start: gridData.start,
        goal: gridData.goal,
      });
      setCompareResults(compareResp.data.results);
      setStatusMessage('Simulation complete');
    } catch (e) {
      console.error(e);
      setStatusMessage('Simulation failed');
    } finally {
      setLoading(false);
    }
  };

  const resetSimulation = () => {
    setRouteResult(null);
    setCompareResults([]);
    setStatusMessage('Ready');
  };

  return (
    <div className="flex flex-col h-screen bg-background text-textPrimary">
      <NavBar status={statusMessage} />
      <div className="flex flex-1 overflow-hidden">
        <LeftSidebar
          algorithms={['astar', 'ucs', 'bfs', 'dfs', 'hill']}
          selected={selectedAlgorithm}
          onSelect={setSelectedAlgorithm}
          onRun={runSimulation}
          onReset={resetSimulation}
          loading={loading}
        />
        <main className="flex-1 overflow-auto p-4">
          {gridData && (
            <GridPanel
              grid={gridData.grid}
              start={gridData.start}
              goal={gridData.goal}
              route={routeResult?.path ?? []}
              visited={routeResult?.visited ?? []}
            />
          )}
        </main>
        <RightSidebar compare={compareResults} selected={selectedAlgorithm} />
      </div>
    </div>
  );
};

export default App;
