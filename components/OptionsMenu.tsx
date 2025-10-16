'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface OptionsMenuProps {
  onBack: () => void;
}

type Tab = 'controls' | 'display' | 'audio' | 'accessibility';

export default function OptionsMenu({ onBack }: OptionsMenuProps) {
  const [activeTab, setActiveTab] = useState<Tab>('controls');

  // Settings state
  const [settings, setSettings] = useState({
    sensitivity: 50,
    invertY: false,
    vibration: true,
    brightness: 70,
    fov: 90,
    motionBlur: true,
    vsync: true,
    masterVolume: 80,
    musicVolume: 60,
    sfxVolume: 90,
    subtitles: true,
    subtitleSize: 'medium',
    colorblindMode: 'none',
    screenShake: true,
    hapticsIntensity: 75,
  });

  const updateSetting = (key: string, value: any) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const SliderControl = ({
    label,
    value,
    onChange,
    min = 0,
    max = 100,
  }: {
    label: string;
    value: number;
    onChange: (val: number) => void;
    min?: number;
    max?: number;
  }) => (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <label className="text-sm text-gray-300">{label}</label>
        <span className="text-white font-bold">{value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-gray-700 appearance-none cursor-pointer slider"
        style={{
          background: `linear-gradient(to right, #E23636 0%, #2B5BA8 ${
            ((value - min) / (max - min)) * 100
          }%, #374151 ${((value - min) / (max - min)) * 100}%, #374151 100%)`,
        }}
      />
    </div>
  );

  const ToggleControl = ({
    label,
    description,
    value,
    onChange,
  }: {
    label: string;
    description?: string;
    value: boolean;
    onChange: (val: boolean) => void;
  }) => (
    <div className="flex items-center justify-between mb-6 pb-6 border-b border-gray-700">
      <div>
        <div className="text-sm text-white mb-1">{label}</div>
        {description && <div className="text-xs text-gray-500">{description}</div>}
      </div>
      <button
        onClick={() => onChange(!value)}
        className={`relative w-14 h-8 rounded-full transition-colors duration-300 ${
          value ? 'bg-gradient-to-r from-spidey-red to-spidey-blue' : 'bg-gray-700'
        }`}
      >
        <div
          className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform duration-300 ${
            value ? 'translate-x-7' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );

  const SelectControl = ({
    label,
    value,
    options,
    onChange,
  }: {
    label: string;
    value: string;
    options: { value: string; label: string }[];
    onChange: (val: string) => void;
  }) => (
    <div className="mb-6">
      <label className="text-sm text-gray-300 mb-2 block">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-gray-800 border-2 border-gray-700 px-4 py-3 text-white focus:border-spidey-accent outline-none transition-colors"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-spidey-dark via-spidey-dark to-purple-900/10 p-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-5xl font-black text-purple-400 glow-accent mb-2">OPTIONS</h1>
          <p className="text-gray-400">Customize your experience</p>
        </div>
        <div className="flex gap-4">
          <button className="px-6 py-3 bg-black/60 border-2 border-gray-600 hover:border-spidey-accent transition-all duration-300 font-bold">
            RESET TO DEFAULT
          </button>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-black/60 border-2 border-spidey-blue/50 hover:border-spidey-accent transition-all duration-300 font-bold"
          >
            ← BACK
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Tabs sidebar */}
        <div className="lg:col-span-1 space-y-2">
          {[
            { id: 'controls' as Tab, label: 'CONTROLS', icon: '🎮' },
            { id: 'display' as Tab, label: 'DISPLAY', icon: '🖥️' },
            { id: 'audio' as Tab, label: 'AUDIO', icon: '🔊' },
            { id: 'accessibility' as Tab, label: 'ACCESSIBILITY', icon: '♿' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full text-left px-6 py-4 font-bold transition-all duration-300 border-2 flex items-center gap-3 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-spidey-red/20 to-spidey-blue/20 border-spidey-accent'
                  : 'bg-black/60 border-gray-700 hover:border-gray-600'
              }`}
            >
              <span className="text-2xl">{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-black/60 backdrop-blur-sm border-2 border-gray-700 p-8"
          >
            {/* Controls */}
            {activeTab === 'controls' && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">Controls</h2>

                <SliderControl
                  label="Camera Sensitivity"
                  value={settings.sensitivity}
                  onChange={(val) => updateSetting('sensitivity', val)}
                />

                <ToggleControl
                  label="Invert Y-Axis"
                  description="Inverts vertical camera movement"
                  value={settings.invertY}
                  onChange={(val) => updateSetting('invertY', val)}
                />

                <ToggleControl
                  label="Vibration"
                  description="Enable controller vibration feedback"
                  value={settings.vibration}
                  onChange={(val) => updateSetting('vibration', val)}
                />

                <div className="mt-8 p-6 bg-gray-900/50 border border-gray-700">
                  <h3 className="text-lg font-bold text-white mb-4">Key Bindings</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {[
                      { action: 'Jump / Web Swing', key: 'SPACE' },
                      { action: 'Sprint', key: 'SHIFT' },
                      { action: 'Attack', key: 'LMB' },
                      { action: 'Web Shoot', key: 'RMB' },
                      { action: 'Dodge', key: 'ALT' },
                      { action: 'Gadget Wheel', key: 'Q' },
                      { action: 'Spider Sense', key: 'E' },
                      { action: 'Mission Menu', key: 'M' },
                    ].map((binding) => (
                      <div key={binding.action} className="flex items-center justify-between">
                        <span className="text-gray-400">{binding.action}</span>
                        <kbd className="px-3 py-1 bg-gray-800 border border-gray-700 text-white font-mono">
                          {binding.key}
                        </kbd>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Display */}
            {activeTab === 'display' && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">Display</h2>

                <SliderControl
                  label="Brightness"
                  value={settings.brightness}
                  onChange={(val) => updateSetting('brightness', val)}
                />

                <SliderControl
                  label="Field of View"
                  value={settings.fov}
                  onChange={(val) => updateSetting('fov', val)}
                  min={70}
                  max={110}
                />

                <ToggleControl
                  label="Motion Blur"
                  description="Adds motion blur effect during fast movement"
                  value={settings.motionBlur}
                  onChange={(val) => updateSetting('motionBlur', val)}
                />

                <ToggleControl
                  label="V-Sync"
                  description="Synchronize frame rate with display refresh rate"
                  value={settings.vsync}
                  onChange={(val) => updateSetting('vsync', val)}
                />

                <SelectControl
                  label="Resolution"
                  value="1920x1080"
                  options={[
                    { value: '1920x1080', label: '1920 x 1080 (Full HD)' },
                    { value: '2560x1440', label: '2560 x 1440 (2K)' },
                    { value: '3840x2160', label: '3840 x 2160 (4K)' },
                  ]}
                  onChange={() => {}}
                />

                <SelectControl
                  label="Graphics Quality"
                  value="high"
                  options={[
                    { value: 'low', label: 'Low' },
                    { value: 'medium', label: 'Medium' },
                    { value: 'high', label: 'High' },
                    { value: 'ultra', label: 'Ultra' },
                  ]}
                  onChange={() => {}}
                />
              </div>
            )}

            {/* Audio */}
            {activeTab === 'audio' && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">Audio</h2>

                <SliderControl
                  label="Master Volume"
                  value={settings.masterVolume}
                  onChange={(val) => updateSetting('masterVolume', val)}
                />

                <SliderControl
                  label="Music Volume"
                  value={settings.musicVolume}
                  onChange={(val) => updateSetting('musicVolume', val)}
                />

                <SliderControl
                  label="Sound Effects Volume"
                  value={settings.sfxVolume}
                  onChange={(val) => updateSetting('sfxVolume', val)}
                />

                <SelectControl
                  label="Audio Output"
                  value="stereo"
                  options={[
                    { value: 'stereo', label: 'Stereo' },
                    { value: 'surround', label: '5.1 Surround' },
                    { value: 'headphones', label: 'Headphones' },
                  ]}
                  onChange={() => {}}
                />
              </div>
            )}

            {/* Accessibility */}
            {activeTab === 'accessibility' && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-6">Accessibility</h2>

                <ToggleControl
                  label="Subtitles"
                  description="Display dialogue and important sound cues as text"
                  value={settings.subtitles}
                  onChange={(val) => updateSetting('subtitles', val)}
                />

                {settings.subtitles && (
                  <SelectControl
                    label="Subtitle Size"
                    value={settings.subtitleSize}
                    options={[
                      { value: 'small', label: 'Small' },
                      { value: 'medium', label: 'Medium' },
                      { value: 'large', label: 'Large' },
                    ]}
                    onChange={(val) => updateSetting('subtitleSize', val)}
                  />
                )}

                <SelectControl
                  label="Colorblind Mode"
                  value={settings.colorblindMode}
                  options={[
                    { value: 'none', label: 'None' },
                    { value: 'protanopia', label: 'Protanopia (Red-Blind)' },
                    { value: 'deuteranopia', label: 'Deuteranopia (Green-Blind)' },
                    { value: 'tritanopia', label: 'Tritanopia (Blue-Blind)' },
                  ]}
                  onChange={(val) => updateSetting('colorblindMode', val)}
                />

                <ToggleControl
                  label="Screen Shake"
                  description="Camera shake during impacts and explosions"
                  value={settings.screenShake}
                  onChange={(val) => updateSetting('screenShake', val)}
                />

                <SliderControl
                  label="Haptics Intensity"
                  value={settings.hapticsIntensity}
                  onChange={(val) => updateSetting('hapticsIntensity', val)}
                />

                <div className="mt-8 p-6 bg-blue-900/20 border border-blue-600/50">
                  <h3 className="text-lg font-bold text-blue-300 mb-2">Accessibility Resources</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">
                    We're committed to making Spider-Man accessible to all players. For additional assistance options
                    and detailed guides, visit our accessibility documentation.
                  </p>
                </div>
              </div>
            )}

            {/* Apply button */}
            <div className="mt-8 pt-8 border-t border-gray-700 flex gap-4">
              <button className="flex-1 py-4 bg-gradient-to-r from-spidey-red to-spidey-blue hover:from-spidey-red/80 hover:to-spidey-blue/80 font-bold text-lg transition-all duration-300 border-2 border-spidey-accent/50">
                APPLY CHANGES
              </button>
              <button className="px-8 py-4 bg-black/60 border-2 border-gray-600 hover:border-gray-500 font-bold transition-all duration-300">
                CANCEL
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
