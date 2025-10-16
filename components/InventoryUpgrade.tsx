'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface InventoryUpgradeProps {
  onBack: () => void;
}

type Tab = 'suits' | 'gadgets' | 'skills';

interface Suit {
  id: number;
  name: string;
  description: string;
  special: string;
  unlocked: boolean;
  equipped: boolean;
}

interface Gadget {
  id: number;
  name: string;
  description: string;
  level: number;
  maxLevel: number;
  unlocked: boolean;
}

interface Skill {
  id: number;
  name: string;
  description: string;
  category: 'combat' | 'traversal' | 'stealth';
  cost: number;
  unlocked: boolean;
  prerequisite?: number;
}

export default function InventoryUpgrade({ onBack }: InventoryUpgradeProps) {
  const [activeTab, setActiveTab] = useState<Tab>('suits');
  const [selectedSuit, setSelectedSuit] = useState<number>(1);
  const [skillPoints, setSkillPoints] = useState(12);

  const suits: Suit[] = [
    {
      id: 1,
      name: 'Classic Suit',
      description: 'The iconic red and blue suit. Perfect balance of style and functionality.',
      special: 'Web Blossom - Rapidly web up all nearby enemies',
      unlocked: true,
      equipped: true,
    },
    {
      id: 2,
      name: 'Stealth Suit',
      description: 'Advanced camouflage technology for infiltration missions.',
      special: 'Holographic Decoy - Create a hologram to distract enemies',
      unlocked: true,
      equipped: false,
    },
    {
      id: 3,
      name: 'Iron Spider',
      description: 'Stark Industries technology at its finest. Enhanced durability and strength.',
      special: 'Spider Arms - Deploy mechanical arms for combat',
      unlocked: true,
      equipped: false,
    },
    {
      id: 4,
      name: 'Symbiote Suit',
      description: 'Incredible power with a dark edge. Increased damage but reduced health.',
      special: 'Symbiote Rage - Unleash devastating melee attacks',
      unlocked: false,
      equipped: false,
    },
  ];

  const gadgets: Gadget[] = [
    { id: 1, name: 'Web Shooters', description: 'Basic web-slinging device', level: 5, maxLevel: 5, unlocked: true },
    { id: 2, name: 'Impact Web', description: 'Explosive web that pins enemies', level: 3, maxLevel: 5, unlocked: true },
    { id: 3, name: 'Spider Drone', description: 'Automated drone for recon and combat', level: 2, maxLevel: 5, unlocked: true },
    { id: 4, name: 'Electric Web', description: 'Electrified webbing that stuns enemies', level: 1, maxLevel: 5, unlocked: true },
    { id: 5, name: 'Suspension Matrix', description: 'Trap enemies in a web cage', level: 0, maxLevel: 5, unlocked: false },
  ];

  const skills: Skill[] = [
    {
      id: 1,
      name: 'Perfect Dodge',
      description: 'Dodge attacks with precise timing to slow time',
      category: 'combat',
      cost: 2,
      unlocked: true,
    },
    {
      id: 2,
      name: 'Air Launcher',
      description: 'Launch enemies into the air for aerial combos',
      category: 'combat',
      cost: 3,
      unlocked: true,
    },
    {
      id: 3,
      name: 'Web Strike',
      description: 'Pull yourself to enemies for a powerful attack',
      category: 'combat',
      cost: 2,
      unlocked: false,
      prerequisite: 2,
    },
    {
      id: 4,
      name: 'Point Launch',
      description: 'Quickly zip to any web point',
      category: 'traversal',
      cost: 2,
      unlocked: true,
    },
    {
      id: 5,
      name: 'Quick Zip',
      description: 'Chain multiple web zips for increased speed',
      category: 'traversal',
      cost: 3,
      unlocked: false,
      prerequisite: 4,
    },
    {
      id: 6,
      name: 'Silent Takedown',
      description: 'Silently neutralize unaware enemies',
      category: 'stealth',
      cost: 2,
      unlocked: true,
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'combat':
        return 'bg-spidey-red';
      case 'traversal':
        return 'bg-spidey-blue';
      case 'stealth':
        return 'bg-purple-600';
      default:
        return 'bg-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-spidey-dark via-spidey-dark to-spidey-red/10 p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-5xl font-black text-spidey-blue glow-blue mb-2">INVENTORY & UPGRADES</h1>
          <p className="text-gray-400">Customize your loadout and abilities</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-black/60 border-2 border-spidey-accent/50 px-6 py-3">
            <div className="text-spidey-accent text-xs font-bold">SKILL POINTS</div>
            <div className="text-3xl font-bold text-white">{skillPoints}</div>
          </div>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-black/60 border-2 border-spidey-blue/50 hover:border-spidey-accent transition-all duration-300 font-bold"
          >
            ← BACK
          </button>
        </div>
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8">
        {[
          { id: 'suits' as Tab, label: 'SUITS' },
          { id: 'gadgets' as Tab, label: 'GADGETS' },
          { id: 'skills' as Tab, label: 'SKILL TREE' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-8 py-4 font-bold text-lg transition-all duration-300 border-2 ${
              activeTab === tab.id
                ? 'bg-gradient-to-r from-spidey-red to-spidey-blue border-spidey-accent'
                : 'bg-black/60 border-gray-600 hover:border-spidey-accent'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="min-h-[600px]">
        {/* Suits */}
        {activeTab === 'suits' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              {suits.map((suit, index) => (
                <motion.button
                  key={suit.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setSelectedSuit(suit.id)}
                  disabled={!suit.unlocked}
                  className={`relative text-left bg-black/60 backdrop-blur-sm border-2 p-6 transition-all duration-300 ${
                    !suit.unlocked
                      ? 'opacity-50 border-gray-600 cursor-not-allowed'
                      : suit.id === selectedSuit
                      ? 'border-spidey-accent shadow-lg shadow-spidey-accent/20'
                      : 'border-spidey-blue/50 hover:border-spidey-accent'
                  }`}
                >
                  {/* Suit preview placeholder */}
                  <div className="aspect-square bg-gradient-to-br from-spidey-red/20 to-spidey-blue/20 mb-4 flex items-center justify-center text-6xl">
                    🕷️
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2">{suit.name}</h3>
                  <p className="text-gray-400 text-sm">{suit.description}</p>

                  {suit.equipped && (
                    <div className="absolute top-4 right-4 bg-green-500 text-black text-xs font-bold px-2 py-1">
                      EQUIPPED
                    </div>
                  )}

                  {!suit.unlocked && (
                    <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-4xl mb-2">🔒</div>
                        <div className="text-gray-400 text-sm">LOCKED</div>
                      </div>
                    </div>
                  )}
                </motion.button>
              ))}
            </div>

            {/* Suit details */}
            <div className="lg:col-span-1">
              {suits.find((s) => s.id === selectedSuit) && (
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="sticky top-8 bg-black/80 backdrop-blur-sm border-2 border-spidey-accent/50 p-6"
                >
                  <div className="text-spidey-accent text-xs font-bold tracking-widest mb-4">SUIT DETAILS</div>

                  <h2 className="text-3xl font-black text-white mb-4">
                    {suits.find((s) => s.id === selectedSuit)?.name}
                  </h2>

                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="text-xs text-gray-500 mb-1">DESCRIPTION</div>
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {suits.find((s) => s.id === selectedSuit)?.description}
                      </p>
                    </div>

                    <div>
                      <div className="text-xs text-gray-500 mb-2">SPECIAL ABILITY</div>
                      <div className="bg-spidey-blue/20 border border-spidey-blue/50 p-3">
                        <p className="text-white text-sm">{suits.find((s) => s.id === selectedSuit)?.special}</p>
                      </div>
                    </div>
                  </div>

                  {suits.find((s) => s.id === selectedSuit)?.unlocked &&
                    !suits.find((s) => s.id === selectedSuit)?.equipped && (
                      <button className="w-full py-4 bg-gradient-to-r from-spidey-red to-spidey-blue hover:from-spidey-red/80 hover:to-spidey-blue/80 font-bold text-lg transition-all duration-300 border-2 border-spidey-accent/50">
                        EQUIP SUIT
                      </button>
                    )}
                </motion.div>
              )}
            </div>
          </div>
        )}

        {/* Gadgets */}
        {activeTab === 'gadgets' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gadgets.map((gadget, index) => (
              <motion.div
                key={gadget.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-black/60 backdrop-blur-sm border-2 p-6 ${
                  gadget.unlocked ? 'border-spidey-blue/50' : 'border-gray-600 opacity-50'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{gadget.name}</h3>
                    <p className="text-gray-400 text-sm">{gadget.description}</p>
                  </div>
                  {!gadget.unlocked && <div className="text-2xl">🔒</div>}
                </div>

                {gadget.unlocked && (
                  <div>
                    <div className="flex items-center justify-between text-xs mb-2">
                      <span className="text-gray-400">LEVEL</span>
                      <span className="text-white font-bold">
                        {gadget.level} / {gadget.maxLevel}
                      </span>
                    </div>
                    <div className="h-3 bg-gray-800 mb-4 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-spidey-blue to-spidey-accent"
                        style={{ width: `${(gadget.level / gadget.maxLevel) * 100}%` }}
                      />
                    </div>
                    {gadget.level < gadget.maxLevel && (
                      <button className="w-full py-2 bg-spidey-blue/20 border border-spidey-blue hover:bg-spidey-blue/40 transition-all duration-300 text-sm font-bold">
                        UPGRADE (500 XP)
                      </button>
                    )}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Skills */}
        {activeTab === 'skills' && (
          <div className="space-y-8">
            {['combat', 'traversal', 'stealth'].map((category) => (
              <div key={category}>
                <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                  <div className={`w-1 h-8 ${getCategoryColor(category)}`} />
                  {category.toUpperCase()}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {skills
                    .filter((skill) => skill.category === category)
                    .map((skill, index) => (
                      <motion.div
                        key={skill.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className={`relative bg-black/60 backdrop-blur-sm border-2 p-6 ${
                          skill.unlocked
                            ? 'border-green-500/50'
                            : skill.prerequisite
                            ? 'border-gray-600 opacity-50'
                            : 'border-spidey-accent/50'
                        }`}
                      >
                        <div className="mb-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="text-lg font-bold text-white">{skill.name}</h4>
                            {skill.unlocked && <div className="text-green-400 text-xl">✓</div>}
                          </div>
                          <p className="text-gray-400 text-sm">{skill.description}</p>
                        </div>

                        <div className="flex items-center justify-between">
                          <div className="text-xs text-gray-500">
                            COST: <span className="text-spidey-accent font-bold">{skill.cost} SP</span>
                          </div>
                          {!skill.unlocked && !skill.prerequisite && (
                            <button
                              className="px-4 py-2 bg-spidey-accent/20 border border-spidey-accent hover:bg-spidey-accent/40 transition-all duration-300 text-xs font-bold"
                              disabled={skillPoints < skill.cost}
                            >
                              UNLOCK
                            </button>
                          )}
                        </div>

                        {skill.prerequisite && !skill.unlocked && (
                          <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
                            <div className="text-center">
                              <div className="text-2xl mb-2">🔒</div>
                              <div className="text-gray-400 text-xs">REQUIRES PREREQUISITE</div>
                            </div>
                          </div>
                        )}
                      </motion.div>
                    ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
