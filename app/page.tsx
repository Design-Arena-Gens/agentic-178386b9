'use client';

import { useState } from 'react';
import MainMenu from '@/components/MainMenu';
import GameHUD from '@/components/GameHUD';
import MissionSelect from '@/components/MissionSelect';
import InventoryUpgrade from '@/components/InventoryUpgrade';
import OptionsMenu from '@/components/OptionsMenu';

type View = 'menu' | 'game' | 'missions' | 'inventory' | 'options';

export default function Home() {
  const [currentView, setCurrentView] = useState<View>('menu');
  const [gameActive, setGameActive] = useState(false);

  const renderView = () => {
    switch (currentView) {
      case 'menu':
        return (
          <MainMenu
            onNewGame={() => {
              setGameActive(true);
              setCurrentView('game');
            }}
            onMissions={() => setCurrentView('missions')}
            onInventory={() => setCurrentView('inventory')}
            onOptions={() => setCurrentView('options')}
          />
        );
      case 'game':
        return (
          <GameHUD
            onPause={() => setCurrentView('menu')}
            onMissions={() => setCurrentView('missions')}
          />
        );
      case 'missions':
        return (
          <MissionSelect
            onBack={() => setCurrentView(gameActive ? 'game' : 'menu')}
            onSelectMission={() => setCurrentView('game')}
          />
        );
      case 'inventory':
        return (
          <InventoryUpgrade
            onBack={() => setCurrentView(gameActive ? 'game' : 'menu')}
          />
        );
      case 'options':
        return (
          <OptionsMenu
            onBack={() => setCurrentView(gameActive ? 'game' : 'menu')}
          />
        );
    }
  };

  return <main className="min-h-screen">{renderView()}</main>;
}
