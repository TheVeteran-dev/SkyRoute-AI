import React from 'react';
import { Activity, Drone } from 'lucide-react';

interface NavBarProps {
  status: string;
}

const NavBar: React.FC<NavBarProps> = ({ status }) => {
  return (
    <header className="flex items-center justify-between bg-card border-b border-border px-4 py-2">
      <div className="flex items-center space-x-2 text-textPrimary">
        <Drone className="h-6 w-6 text-primary" />
        <h1 className="text-lg font-semibold">SkyRoute AI</h1>
        <span className="text-sm text-textSecondary">Autonomous Drone Delivery Simulator</span>
      </div>
      <div className="flex items-center space-x-4 text-sm text-textSecondary">
        <span>{status}</span>
        <Activity className="h-4 w-4 text-primary" />
      </div>
    </header>
  );
};

export default NavBar;
