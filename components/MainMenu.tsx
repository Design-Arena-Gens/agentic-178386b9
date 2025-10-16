'use client';

import { motion } from 'framer-motion';

interface MainMenuProps {
  onNewGame: () => void;
  onMissions: () => void;
  onInventory: () => void;
  onOptions: () => void;
}

export default function MainMenu({ onNewGame, onMissions, onInventory, onOptions }: MainMenuProps) {
  const menuItems = [
    { label: 'Continue Game', action: onNewGame },
    { label: 'Mission Select', action: onMissions },
    { label: 'Inventory & Upgrades', action: onInventory },
    { label: 'Options', action: onOptions },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-spidey-dark via-spidey-dark to-spidey-blue/20">
      {/* Background web pattern */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="web" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M50 0 L50 100 M0 50 L100 50 M25 0 L75 100 M75 0 L25 100" stroke="#E23636" strokeWidth="0.5" fill="none" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#web)" />
        </svg>
      </div>

      {/* Scanline effect */}
      <div className="scanline absolute inset-0 pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-16 text-center"
        >
          <h1 className="text-7xl md:text-9xl font-black tracking-wider mb-4">
            <span className="web-gradient bg-clip-text text-transparent glow-red">
              SPIDER-MAN
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-spidey-accent glow-accent tracking-widest">
            WEB OF SHADOWS
          </p>
        </motion.div>

        {/* Menu items */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col gap-4 w-full max-w-md"
        >
          {menuItems.map((item, index) => (
            <motion.button
              key={item.label}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              whileHover={{ scale: 1.05, x: 10 }}
              whileTap={{ scale: 0.95 }}
              onClick={item.action}
              className="relative px-8 py-4 text-xl font-bold tracking-wide text-left overflow-hidden group"
            >
              {/* Background */}
              <div className="absolute inset-0 bg-gradient-to-r from-spidey-red/20 to-spidey-blue/20 border-2 border-spidey-red/50 group-hover:border-spidey-accent transition-all duration-300" />

              {/* Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-spidey-red to-spidey-blue opacity-0 group-hover:opacity-30 transition-opacity duration-300" />

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-3 h-3 bg-spidey-accent" />

              <span className="relative z-10 group-hover:text-white transition-colors duration-300">
                {item.label}
              </span>
            </motion.button>
          ))}
        </motion.div>

        {/* Footer hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 text-center text-sm text-gray-500"
        >
          <p>Press any button to interact • Navigate with mouse or keyboard</p>
        </motion.div>
      </div>
    </div>
  );
}
