'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface GameHUDProps {
  onPause: () => void;
  onMissions: () => void;
}

export default function GameHUD({ onPause, onMissions }: GameHUDProps) {
  const [health, setHealth] = useState(100);
  const [webFluid, setWebFluid] = useState(85);
  const [speed, setSpeed] = useState(0);
  const [altitude, setAltitude] = useState(152);
  const [showMissionAlert, setShowMissionAlert] = useState(true);

  // Simulate dynamic stats
  useEffect(() => {
    const interval = setInterval(() => {
      setSpeed(Math.floor(Math.random() * 100));
      setAltitude(Math.floor(100 + Math.random() * 200));
      setWebFluid((prev) => Math.max(20, prev - Math.random() * 2));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-gray-800 via-gray-700 to-gray-900 overflow-hidden">
      {/* Simulated game world background */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30" />

      {/* Scanline effect */}
      <div className="scanline absolute inset-0 pointer-events-none" />

      {/* Top left - Health & Web Fluid */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute top-8 left-8 space-y-4"
      >
        {/* Health */}
        <div className="bg-black/60 backdrop-blur-sm border-2 border-spidey-red/50 p-4 w-64">
          <div className="flex items-center justify-between mb-2">
            <span className="text-spidey-red font-bold text-sm tracking-wider">HEALTH</span>
            <span className="text-white font-bold">{health}%</span>
          </div>
          <div className="h-3 bg-gray-800 border border-spidey-red/30 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${health}%` }}
              className="h-full bg-gradient-to-r from-spidey-red to-red-600"
            />
          </div>
        </div>

        {/* Web Fluid */}
        <div className="bg-black/60 backdrop-blur-sm border-2 border-spidey-blue/50 p-4 w-64">
          <div className="flex items-center justify-between mb-2">
            <span className="text-spidey-blue font-bold text-sm tracking-wider">WEB FLUID</span>
            <span className="text-white font-bold">{webFluid.toFixed(0)}%</span>
          </div>
          <div className="h-3 bg-gray-800 border border-spidey-blue/30 overflow-hidden">
            <motion.div
              animate={{ width: `${webFluid}%` }}
              className="h-full bg-gradient-to-r from-spidey-blue to-blue-400"
            />
          </div>
        </div>
      </motion.div>

      {/* Top right - Current objective */}
      <AnimatePresence>
        {showMissionAlert && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, x: 400 }}
            className="absolute top-8 right-8 bg-black/80 backdrop-blur-sm border-2 border-spidey-accent/50 p-6 max-w-sm"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <div className="text-spidey-accent text-xs font-bold tracking-widest mb-1">
                  MISSION OBJECTIVE
                </div>
                <h3 className="text-white font-bold text-lg">Stop the Bank Robbery</h3>
              </div>
              <button
                onClick={() => setShowMissionAlert(false)}
                className="text-gray-400 hover:text-white text-xl leading-none"
              >
                ×
              </button>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Criminals are robbing the Manhattan Trust. Neutralize all threats without harming civilians.
            </p>
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-spidey-accent animate-pulse" />
                <span className="text-gray-400">0.8 km away</span>
              </div>
              <div className="text-yellow-400">Priority: HIGH</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom left - Nearby crimes */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-8 left-8 bg-black/60 backdrop-blur-sm border border-spidey-red/30 p-4 w-72"
      >
        <div className="text-spidey-red text-xs font-bold tracking-widest mb-3">NEARBY CRIMES</div>
        <div className="space-y-2 text-sm">
          {[
            { type: 'Armed Robbery', distance: '1.2 km', direction: 'NE' },
            { type: 'Car Chase', distance: '2.5 km', direction: 'W' },
            { type: 'Hostage Situation', distance: '3.1 km', direction: 'S' },
          ].map((crime, i) => (
            <div key={i} className="flex items-center justify-between text-gray-300 hover:text-white transition-colors cursor-pointer group">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-spidey-red group-hover:bg-spidey-accent" />
                <span>{crime.type}</span>
              </div>
              <span className="text-xs text-gray-500">
                {crime.distance} {crime.direction}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Bottom center - Traversal stats */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-8"
      >
        {/* Speed */}
        <div className="bg-black/60 backdrop-blur-sm border-2 border-spidey-accent/50 px-6 py-3 text-center min-w-[120px]">
          <div className="text-spidey-accent text-xs font-bold tracking-widest mb-1">SPEED</div>
          <div className="text-white text-3xl font-bold glow-accent">{speed}</div>
          <div className="text-gray-400 text-xs">km/h</div>
        </div>

        {/* Altitude */}
        <div className="bg-black/60 backdrop-blur-sm border-2 border-spidey-blue/50 px-6 py-3 text-center min-w-[120px]">
          <div className="text-spidey-blue text-xs font-bold tracking-widest mb-1">ALTITUDE</div>
          <div className="text-white text-3xl font-bold glow-blue">{altitude}</div>
          <div className="text-gray-400 text-xs">meters</div>
        </div>
      </motion.div>

      {/* Bottom right - Controls hint */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        className="absolute bottom-8 right-8 bg-black/60 backdrop-blur-sm border border-gray-600 p-4 text-sm"
      >
        <div className="space-y-2 text-gray-400">
          <div className="flex items-center gap-3">
            <kbd className="px-2 py-1 bg-gray-700 border border-gray-600 text-xs">ESC</kbd>
            <span>Pause Menu</span>
          </div>
          <div className="flex items-center gap-3">
            <kbd className="px-2 py-1 bg-gray-700 border border-gray-600 text-xs">M</kbd>
            <span>Mission Select</span>
          </div>
          <div className="flex items-center gap-3">
            <kbd className="px-2 py-1 bg-gray-700 border border-gray-600 text-xs">TAB</kbd>
            <span>Web Targeting</span>
          </div>
        </div>
      </motion.div>

      {/* Center crosshair */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative w-8 h-8">
          <div className="absolute top-0 left-1/2 w-0.5 h-2 bg-spidey-accent -translate-x-1/2" />
          <div className="absolute bottom-0 left-1/2 w-0.5 h-2 bg-spidey-accent -translate-x-1/2" />
          <div className="absolute left-0 top-1/2 w-2 h-0.5 bg-spidey-accent -translate-y-1/2" />
          <div className="absolute right-0 top-1/2 w-2 h-0.5 bg-spidey-accent -translate-y-1/2" />
        </div>
      </div>

      {/* Web targeting indicator */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="absolute top-1/3 right-1/3"
      >
        <div className="relative">
          <div className="w-12 h-12 border-2 border-spidey-accent rounded-full animate-ping opacity-75" />
          <div className="absolute inset-0 w-12 h-12 border-2 border-spidey-accent rounded-full" />
        </div>
      </motion.div>

      {/* Quick action buttons (simulated) */}
      <div className="absolute top-1/2 right-8 -translate-y-1/2 space-y-4">
        <button
          onClick={onMissions}
          className="w-12 h-12 bg-black/60 backdrop-blur-sm border-2 border-spidey-blue/50 hover:border-spidey-accent transition-all duration-300 flex items-center justify-center"
        >
          <span className="text-spidey-blue text-xl">M</span>
        </button>
        <button
          onClick={onPause}
          className="w-12 h-12 bg-black/60 backdrop-blur-sm border-2 border-spidey-red/50 hover:border-spidey-accent transition-all duration-300 flex items-center justify-center"
        >
          <span className="text-spidey-red text-xl">⏸</span>
        </button>
      </div>
    </div>
  );
}
