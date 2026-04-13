import React, { useState } from 'react';
import { Multipliers, RangeLevel, SpreadStats, BulletImpact } from '@/src/data/weapons';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Target, Crosshair, Zap, Timer, Move, Gauge, Wind, Package, RotateCcw, Shield, Bomb } from 'lucide-react';

interface DamageShowcaseProps {
  multipliers: Multipliers;
  ranges: RangeLevel[];
  adsSpread: SpreadStats;
  hipfireSpread: SpreadStats;
  fireInterval: number;
  burstStats?: {
    shotsPerBurst: number;
    fireIntervalInBurst: number;
    delayBetweenBursts: number;
  };
  adsTime: number;
  movementSpeed: number;
  sprintSpeed: number;
  adsMovementSpeed: number;
  sprintToFire: number;
  magCapacity: number;
  reloadTime: number;
  emptyReloadTime: number;
  hitFlinch: number;
  bulletImpact: BulletImpact;
  damageBonus?: number;
  hasMultiplier?: boolean;
}

export function DamageShowcase({ 
  multipliers, 
  ranges, 
  adsSpread,
  hipfireSpread,
  fireInterval,
  burstStats,
  adsTime,
  movementSpeed,
  sprintSpeed,
  adsMovementSpeed,
  sprintToFire,
  magCapacity,
  reloadTime,
  emptyReloadTime,
  hitFlinch,
  bulletImpact,
  damageBonus = 0, 
  hasMultiplier = false 
}: DamageShowcaseProps) {
  const [activeRangeIndex, setActiveRangeIndex] = useState(0);
  const currentRange = ranges[activeRangeIndex];

  const calculateDamage = (multiplier: number) => {
    return Math.floor(currentRange.baseDamage * multiplier) + damageBonus;
  };

  const nextRange = () => {
    setActiveRangeIndex((prev) => (prev + 1) % ranges.length);
  };

  const prevRange = () => {
    setActiveRangeIndex((prev) => (prev - 1 + ranges.length) % ranges.length);
  };

  const getRangeLabel = (index: number) => {
    const r = ranges[index];
    if (index === 0) return `0-${r.distance}m`;
    if (r.distance === 999) return `${ranges[index - 1].distance}m+`;
    return `${ranges[index - 1].distance}-${r.distance}m`;
  };

  const parts = [
    { id: 'head', label: 'Head', value: calculateDamage(multipliers.head), color: 'fill-red-500/40 hover:fill-red-500/60' },
    { id: 'chest', label: 'Chest', value: calculateDamage(multipliers.chest), color: 'fill-orange-500/40 hover:fill-orange-500/60' },
    { id: 'stomach', label: 'Stomach', value: calculateDamage(multipliers.stomach), color: 'fill-yellow-500/40 hover:fill-yellow-500/60' },
    { id: 'upperArm', label: 'Upper Arm', value: calculateDamage(multipliers.upperArm), color: 'fill-blue-500/40 hover:fill-blue-500/60' },
    { id: 'lowerArm', label: 'Lower Arm', value: calculateDamage(multipliers.lowerArm), color: 'fill-cyan-500/40 hover:fill-cyan-500/60' },
    { id: 'legs', label: 'Legs', value: calculateDamage(multipliers.legs), color: 'fill-green-500/40 hover:fill-green-500/60' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {!burstStats && (
          <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
            <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
              <Zap size={16} />
            </div>
            <div>
              <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">
                Fire Interval
              </div>
              <div className="text-sm font-mono font-bold text-white">{fireInterval}ms</div>
            </div>
          </div>
        )}
        {burstStats && (
          <>
            <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
              <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
                <Zap size={16} />
              </div>
              <div>
                <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Shots Per Burst</div>
                <div className="text-sm font-mono font-bold text-white">{burstStats.shotsPerBurst}</div>
              </div>
            </div>
            <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
              <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
                <Zap size={16} />
              </div>
              <div>
                <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Fire Interval in Burst</div>
                <div className="text-sm font-mono font-bold text-white">{burstStats.fireIntervalInBurst}ms</div>
              </div>
            </div>
            <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
              <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
                <Zap size={16} />
              </div>
              <div>
                <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Fire Interval between Bursts</div>
                <div className="text-sm font-mono font-bold text-white">{burstStats.delayBetweenBursts}ms</div>
              </div>
            </div>
          </>
        )}
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
          <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
            <Timer size={16} />
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Aiming Time</div>
            <div className="text-sm font-mono font-bold text-white">{adsTime}ms</div>
          </div>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
          <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
            <Move size={16} />
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Move Speed</div>
            <div className="text-sm font-mono font-bold text-white">{movementSpeed}m/s</div>
          </div>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
          <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
            <Gauge size={16} />
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Sprint Speed</div>
            <div className="text-sm font-mono font-bold text-white">{sprintSpeed}m/s</div>
          </div>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
          <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
            <Wind size={16} />
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">ADS Move Speed</div>
            <div className="text-sm font-mono font-bold text-white">{adsMovementSpeed}m/s</div>
          </div>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
          <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
            <Timer size={16} />
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Sprint-to-Fire</div>
            <div className="text-sm font-mono font-bold text-white">{sprintToFire}ms</div>
          </div>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
          <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
            <Package size={16} />
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Mag Capacity</div>
            <div className="text-sm font-mono font-bold text-white">{magCapacity}</div>
          </div>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
          <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
            <RotateCcw size={16} />
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Reload Time</div>
            <div className="text-sm font-mono font-bold text-white">{reloadTime}s / {emptyReloadTime}s</div>
          </div>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
          <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
            <Shield size={16} />
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Hit Flinch</div>
            <div className="text-sm font-mono font-bold text-white">{hitFlinch}</div>
          </div>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
          <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-yellow-500 transition-colors">
            <Bomb size={16} />
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Bullet Impact</div>
            <div className="text-sm font-mono font-bold text-white">{bulletImpact.base.toFixed(2)} ({bulletImpact.bonus.toFixed(2)})</div>
          </div>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
          <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-white transition-colors">
            <Target size={16} />
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">ADS Spread</div>
            <div className="text-sm font-mono font-bold text-white">{adsSpread.max}({adsSpread.initial})</div>
          </div>
        </div>
        <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800 flex items-center gap-3 group hover:border-zinc-600 transition-colors">
          <div className="p-2 bg-zinc-900 rounded-lg text-zinc-400 group-hover:text-white transition-colors">
            <Crosshair size={16} />
          </div>
          <div>
            <div className="text-[9px] font-bold uppercase text-zinc-500 tracking-wider">Hipfire Spread</div>
            <div className="text-sm font-mono font-bold text-white">{hipfireSpread.max}({hipfireSpread.initial})</div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Range Level</label>
            <div className="text-xs font-mono text-yellow-500">Base Damage: {currentRange.baseDamage}</div>
          </div>
          
          <div className="flex items-center gap-2 bg-zinc-950 p-1 rounded-lg border border-zinc-800">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={prevRange}
              className="h-10 w-10 text-zinc-400 hover:text-white hover:bg-zinc-900"
            >
              <ChevronLeft size={20} />
            </Button>
            
            <div className="flex-1 text-center">
              <div className="text-lg font-mono font-bold uppercase text-white tracking-tighter">
                {getRangeLabel(activeRangeIndex)}
              </div>
              <div className="text-[10px] font-mono text-zinc-500 uppercase">
                Distance Range
              </div>
            </div>

            <Button 
              variant="ghost" 
              size="icon" 
              onClick={nextRange}
              className="h-10 w-10 text-zinc-400 hover:text-white hover:bg-zinc-900"
            >
              <ChevronRight size={20} />
            </Button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-8 bg-zinc-900/50 p-6 rounded-xl border border-zinc-800">
        <div className="relative w-48 h-80">
          <svg viewBox="0 0 100 200" className="w-full h-full drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            {/* Head */}
            <circle cx="50" cy="25" r="15" className={`transition-colors cursor-help ${parts[0].color}`} />
            
            {/* Chest */}
            <rect x="30" y="45" width="40" height="35" rx="5" className={`transition-colors cursor-help ${parts[1].color}`} />
            
            {/* Stomach */}
            <rect x="32" y="85" width="36" height="30" rx="5" className={`transition-colors cursor-help ${parts[2].color}`} />
            
            {/* Upper Arms */}
            <rect x="10" y="45" width="15" height="35" rx="5" className={`transition-colors cursor-help ${parts[3].color}`} />
            <rect x="75" y="45" width="15" height="35" rx="5" className={`transition-colors cursor-help ${parts[3].color}`} />
            
            {/* Lower Arms */}
            <rect x="10" y="85" width="15" height="35" rx="5" className={`transition-colors cursor-help ${parts[4].color}`} />
            <rect x="75" y="85" width="15" height="35" rx="5" className={`transition-colors cursor-help ${parts[4].color}`} />
            
            {/* Legs */}
            <rect x="30" y="120" width="18" height="70" rx="5" className={`transition-colors cursor-help ${parts[5].color}`} />
            <rect x="52" y="120" width="18" height="70" rx="5" className={`transition-colors cursor-help ${parts[5].color}`} />
          </svg>
        </div>

        <div className="flex-1 w-full space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-xl font-black uppercase italic text-white tracking-tight">Damage Profile</h4>
            {hasMultiplier && (
              <div className="bg-green-500/20 text-green-400 text-[10px] font-black uppercase px-2 py-1 rounded border border-green-500/30 animate-pulse">
                Multiplier Active
              </div>
            )}
          </div>
          <div className="grid grid-cols-1 gap-2">
            {parts.map((part) => (
              <div key={part.id} className="flex items-center justify-between bg-zinc-950 p-3 rounded-lg border border-zinc-800 group hover:border-zinc-600 transition-colors">
                <div className="flex flex-col">
                  <span className="text-[10px] font-bold uppercase text-zinc-500 group-hover:text-zinc-300 transition-colors">{part.label}</span>
                  <span className="text-[9px] font-mono text-zinc-600">x{multipliers[part.id as keyof Multipliers]} Multiplier</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-black italic text-yellow-500">{part.value}</span>
                  <span className="text-[10px] font-mono text-zinc-600 uppercase">DMG</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </div>
);
}
