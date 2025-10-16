'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface MissionSelectProps {
  onBack: () => void;
  onSelectMission: () => void;
}

interface Mission {
  id: number;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Extreme';
  rewards: string[];
  progress: number;
  status: 'available' | 'in-progress' | 'completed';
  type: 'main' | 'side';
}

export default function MissionSelect({ onBack, onSelectMission }: MissionSelectProps) {
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);

  const missions: Mission[] = [
    {
      id: 1,
      title: 'The Sinister Six',
      description: 'Face off against the most dangerous villains in New York. This is the ultimate test of your abilities.',
      difficulty: 'Extreme',
      rewards: ['1500 XP', 'Advanced Web-Shooters', 'Black Suit'],
      progress: 75,
      status: 'in-progress',
      type: 'main',
    },
    {
      id: 2,
      title: 'Bank Heist',
      description: 'Stop armed criminals from robbing Manhattan Trust. Protect civilians and prevent casualties.',
      difficulty: 'Medium',
      rewards: ['500 XP', 'Impact Web Upgrade'],
      progress: 0,
      status: 'available',
      type: 'side',
    },
    {
      id: 3,
      title: 'Rescue Mission',
      description: 'Citizens are trapped in a burning building. Every second counts!',
      difficulty: 'Hard',
      rewards: ['800 XP', 'Hero Token x3'],
      progress: 0,
      status: 'available',
      type: 'side',
    },
    {
      id: 4,
      title: 'Prowler Hunt',
      description: 'Track down the Prowler before he steals Oscorp technology. Use your detective skills.',
      difficulty: 'Hard',
      rewards: ['1000 XP', 'Stealth Suit Mod'],
      progress: 100,
      status: 'completed',
      type: 'main',
    },
    {
      id: 5,
      title: 'Street Races',
      description: 'Compete in underground web-swinging races across Manhattan. Test your traversal skills.',
      difficulty: 'Easy',
      rewards: ['300 XP', 'Velocity Suit'],
      progress: 0,
      status: 'available',
      type: 'side',
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy':
        return 'text-green-400';
      case 'Medium':
        return 'text-yellow-400';
      case 'Hard':
        return 'text-orange-400';
      case 'Extreme':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'border-spidey-blue/50';
      case 'in-progress':
        return 'border-spidey-accent/50';
      case 'completed':
        return 'border-green-500/50';
      default:
        return 'border-gray-500/50';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-spidey-dark via-spidey-dark to-spidey-blue/10 p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-5xl font-black text-spidey-red glow-red mb-2">MISSION SELECT</h1>
          <p className="text-gray-400">Choose your next challenge</p>
        </div>
        <button
          onClick={onBack}
          className="px-6 py-3 bg-black/60 border-2 border-spidey-red/50 hover:border-spidey-accent transition-all duration-300 font-bold"
        >
          ← BACK
        </button>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Mission list */}
        <div className="lg:col-span-2 space-y-4">
          {missions.map((mission, index) => (
            <motion.button
              key={mission.id}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, x: 10 }}
              onClick={() => setSelectedMission(mission)}
              className={`w-full text-left bg-black/60 backdrop-blur-sm border-2 ${getStatusColor(
                mission.status
              )} p-6 transition-all duration-300 ${
                selectedMission?.id === mission.id ? 'border-spidey-accent shadow-lg shadow-spidey-accent/20' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className={`text-xs font-bold px-2 py-1 ${
                        mission.type === 'main' ? 'bg-spidey-red' : 'bg-spidey-blue'
                      }`}
                    >
                      {mission.type.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-500">#{mission.id.toString().padStart(3, '0')}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">{mission.title}</h3>
                  <p className="text-gray-400 text-sm line-clamp-2">{mission.description}</p>
                </div>
                <div className="text-right ml-4">
                  <div className={`text-sm font-bold ${getDifficultyColor(mission.difficulty)} mb-2`}>
                    {mission.difficulty}
                  </div>
                  {mission.status === 'in-progress' && (
                    <div className="text-spidey-accent text-xs">IN PROGRESS</div>
                  )}
                  {mission.status === 'completed' && (
                    <div className="text-green-400 text-xs">✓ COMPLETED</div>
                  )}
                </div>
              </div>

              {/* Progress bar for in-progress missions */}
              {mission.status === 'in-progress' && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-400">Progress</span>
                    <span className="text-white font-bold">{mission.progress}%</span>
                  </div>
                  <div className="h-2 bg-gray-800 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${mission.progress}%` }}
                      className="h-full bg-gradient-to-r from-spidey-accent to-spidey-blue"
                    />
                  </div>
                </div>
              )}
            </motion.button>
          ))}
        </div>

        {/* Mission details panel */}
        <div className="lg:col-span-1">
          {selectedMission ? (
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-8 bg-black/80 backdrop-blur-sm border-2 border-spidey-accent/50 p-6"
            >
              <div className="mb-6">
                <div className="text-spidey-accent text-xs font-bold tracking-widest mb-2">
                  MISSION DETAILS
                </div>
                <h2 className="text-3xl font-black text-white mb-4">{selectedMission.title}</h2>
                <p className="text-gray-300 leading-relaxed">{selectedMission.description}</p>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <div className="text-xs text-gray-500 mb-1">DIFFICULTY</div>
                  <div className={`text-lg font-bold ${getDifficultyColor(selectedMission.difficulty)}`}>
                    {selectedMission.difficulty}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-2">REWARDS</div>
                  <div className="space-y-2">
                    {selectedMission.rewards.map((reward, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 bg-spidey-accent" />
                        <span className="text-gray-300">{reward}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1">STATUS</div>
                  <div className="text-lg font-bold text-white capitalize">{selectedMission.status.replace('-', ' ')}</div>
                </div>
              </div>

              {selectedMission.status !== 'completed' && (
                <button
                  onClick={onSelectMission}
                  className="w-full py-4 bg-gradient-to-r from-spidey-red to-spidey-blue hover:from-spidey-red/80 hover:to-spidey-blue/80 font-bold text-lg transition-all duration-300 border-2 border-spidey-accent/50"
                >
                  {selectedMission.status === 'in-progress' ? 'CONTINUE MISSION' : 'START MISSION'}
                </button>
              )}

              {selectedMission.status === 'completed' && (
                <div className="w-full py-4 bg-green-900/30 border-2 border-green-500/50 font-bold text-center text-green-400">
                  ✓ MISSION COMPLETED
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="sticky top-8 bg-black/60 backdrop-blur-sm border-2 border-gray-600/50 p-6 text-center"
            >
              <div className="text-gray-500 text-sm">Select a mission to view details</div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
