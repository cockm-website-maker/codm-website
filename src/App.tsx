/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { WEAPONS, Weapon, WeaponCategory } from './data/weapons';
import { WeaponCard } from './components/WeaponCard';
import { Gunsmith } from './components/Gunsmith';
import { Comparison } from './components/Comparison';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import { Search, Shield, Crosshair, BarChart3, LayoutGrid, ArrowLeft } from 'lucide-react';

type ViewState = 'categories' | 'list' | 'gunsmith' | 'compare';

const CATEGORIES: { name: WeaponCategory; icon: string; image?: string; description: string; scale?: string }[] = [
  { 
    name: 'Assault Rifle', 
    icon: '🔫', 
    image: '/images/ar.png', 
    description: 'Versatile weapons for mid-range combat.' 
  },
  { 
    name: 'SMG', 
    icon: '⚡', 
    image: '/images/smg.png', 
    description: 'Fast-firing weapons for close quarters.',
    scale: 'scale-150'
  },
  { 
    name: 'Sniper', 
    icon: '🎯', 
    image: '/images/sniper.png', 
    description: 'Precision rifles for long-distance elimination.',
    scale: 'scale-[1.8]'
  },
  { 
    name: 'LMG', 
    icon: '🔥', 
    image: '/images/lmg.png', 
    description: 'Heavy weapons with large magazines.',
    scale: 'scale-[0.65]'
  },
  { 
    name: 'Shotgun', 
    icon: '💥', 
    image: '/images/shotgun.png', 
    description: 'Devastating power at point-blank range.',
    scale: 'scale-150'
  },
  { 
    name: 'Marksman', 
    icon: '👁️', 
    image: '/images/marksman.png', 
    description: 'Semi-auto rifles for tactical precision.',
    scale: 'scale-[1.7]'
  },
  { 
    name: 'Pistol', 
    icon: '🔫', 
    image: '/images/pistol.png', 
    description: 'Reliable sidearms for backup or tactical use.',
    scale: 'scale-90'
  },
];

export default function App() {
  const [view, setView] = useState<ViewState>('categories');
  const [selectedWeapon, setSelectedWeapon] = useState<Weapon | null>(null);
  const [compareList, setCompareList] = useState<Weapon[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<WeaponCategory | 'All'>('All');

  const filteredWeapons = useMemo(() => {
    return WEAPONS.filter(w => {
      const matchesSearch = w.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === 'All' || w.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  const handleSelectCategory = (category: WeaponCategory) => {
    setActiveCategory(category);
    setView('list');
  };

  const handleSelectWeapon = (weapon: Weapon) => {
    setSelectedWeapon(weapon);
    setView('gunsmith');
  };

  const handleToggleCompare = (weapon: Weapon) => {
    setCompareList(prev => {
      const exists = prev.find(w => w.id === weapon.id);
      if (exists) {
        return prev.filter(w => w.id !== weapon.id);
      }
      if (prev.length >= 3) return prev; // Max 3 for comparison
      return [...prev, weapon];
    });
  };

  const handleRemoveFromCompare = (id: string) => {
    setCompareList(prev => prev.filter(w => w.id !== id));
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-yellow-500 selection:text-black">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => setView('categories')}
          >
            <div className="w-8 h-8 bg-yellow-500 rounded flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Crosshair className="text-black" size={20} />
            </div>
            <h1 className="text-3xl font-black italic uppercase tracking-tighter">
              CODM <span className="text-yellow-500">Gunsmith</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <Button 
              variant="ghost" 
              className={`text-base font-mono font-bold uppercase tracking-widest ${view === 'categories' ? 'text-yellow-500' : 'text-zinc-400'}`}
              onClick={() => setView('categories')}
            >
              Categories
            </Button>
            <Button 
              variant="ghost" 
              className={`text-base font-mono font-bold uppercase tracking-widest ${view === 'list' ? 'text-yellow-500' : 'text-zinc-400'}`}
              onClick={() => setView('list')}
            >
              Arsenal
            </Button>
            <Button 
              variant="ghost" 
              className={`text-base font-mono font-bold uppercase tracking-widest ${view === 'compare' ? 'text-yellow-500' : 'text-zinc-400'}`}
              onClick={() => setView('compare')}
            >
              Compare {compareList.length > 0 && `(${compareList.length})`}
            </Button>
          </nav>

          <div className="flex items-center gap-2">
            {compareList.length > 0 && view !== 'compare' && (
              <Button 
                size="sm" 
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold text-xs uppercase"
                onClick={() => setView('compare')}
              >
                Compare {compareList.length}
              </Button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {view === 'categories' && (
          <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="text-center space-y-4 max-w-2xl mx-auto">
              <h2 className="text-5xl font-black uppercase italic tracking-tighter leading-none">
                Select Your <span className="text-yellow-500">Class</span>
              </h2>
              <p className="text-zinc-400 text-lg">
                Choose a weapon category to explore the arsenal and start building your perfect loadout.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {CATEGORIES.map((cat) => (
                <Card 
                  key={cat.name} 
                  className="bg-zinc-900 border-zinc-800 hover:border-yellow-500/50 transition-all cursor-pointer group overflow-hidden"
                  onClick={() => handleSelectCategory(cat.name)}
                >
                  <CardContent className="p-8 flex flex-col items-center text-center space-y-4">
                    <div className={`h-24 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${cat.scale || ''}`}>
                      {cat.image ? (
                        <img 
                          src={cat.image} 
                          alt={cat.name} 
                          className="h-full w-auto object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <span className="text-5xl">{cat.icon}</span>
                      )}
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black uppercase italic tracking-tight text-white group-hover:text-yellow-500 transition-colors">
                        {cat.name}s
                      </h3>
                      <p className="text-zinc-500 text-sm">{cat.description}</p>
                    </div>
                    <Button variant="outline" className="border-zinc-700 group-hover:bg-yellow-500 group-hover:text-black group-hover:border-yellow-500 transition-all">
                      View Weapons
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {view === 'list' && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon" onClick={() => setView('categories')} className="text-zinc-400 hover:text-black hover:bg-white transition-colors">
                <ArrowLeft size={20} />
              </Button>
              <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white">
                {activeCategory} <span className="text-yellow-500">Arsenal</span>
              </h2>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-zinc-900/50 p-4 rounded-xl border border-zinc-800">
              <div className="relative w-full md:w-72">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                <Input 
                  placeholder="Search weapons..." 
                  className="pl-10 bg-zinc-950 border-zinc-800 focus:ring-yellow-500/50 text-white"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <Tabs 
                value={activeCategory} 
                onValueChange={(val) => setActiveCategory(val as any)}
                className="w-full md:w-auto"
              >
                <TabsList className="bg-zinc-950 border border-zinc-800 w-full md:w-auto grid grid-cols-4 h-auto p-1">
                  <TabsTrigger value="All" className="data-[state=active]:bg-yellow-500 data-[state=active]:text-black py-2">All</TabsTrigger>
                  <TabsTrigger value="Assault Rifle" className="data-[state=active]:bg-yellow-500 data-[state=active]:text-black py-2">AR</TabsTrigger>
                  <TabsTrigger value="SMG" className="data-[state=active]:bg-yellow-500 data-[state=active]:text-black py-2">SMG</TabsTrigger>
                  <TabsTrigger value="Sniper" className="data-[state=active]:bg-yellow-500 data-[state=active]:text-black py-2">Sniper</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            {/* Weapon Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredWeapons.map(weapon => (
                <WeaponCard 
                  key={weapon.id} 
                  weapon={weapon} 
                  onSelect={handleSelectWeapon}
                  onCompare={handleToggleCompare}
                  isComparing={compareList.some(w => w.id === weapon.id)}
                />
              ))}
            </div>

            {filteredWeapons.length === 0 && (
              <div className="text-center py-20">
                <p className="text-zinc-500 text-lg">No weapons found matching your criteria.</p>
              </div>
            )}
          </div>
        )}

        {view === 'gunsmith' && selectedWeapon && (
          <Gunsmith 
            weapon={selectedWeapon} 
            onBack={() => setView('list')} 
          />
        )}

        {view === 'compare' && (
          <Comparison 
            weapons={compareList} 
            onRemove={handleRemoveFromCompare}
            onBack={() => setView('list')}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Crosshair className="text-yellow-500" size={24} />
              <h3 className="text-xl font-black italic uppercase tracking-tighter">
                CODM <span className="text-yellow-500">Gunsmith</span>
              </h3>
            </div>
            <p className="text-zinc-500 text-sm">
              The ultimate companion for COD Mobile players. Analyze, compare, and dominate.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li><button onClick={() => setView('list')} className="hover:text-yellow-500 transition-colors">Arsenal</button></li>
              <li><button onClick={() => setView('compare')} className="hover:text-yellow-500 transition-colors">Comparison</button></li>
              <li><a href="#" className="hover:text-yellow-500 transition-colors">Meta Rankings</a></li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white">Community</h4>
            <p className="text-zinc-500 text-sm">
              Join our Discord to share your best builds and stay updated with the latest season changes.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-zinc-900 text-center text-zinc-600 text-[10px] uppercase tracking-widest">
          &copy; 2026 CODM Gunsmith. Not affiliated with Activision or TiMi Studio Group.
        </div>
      </footer>
    </div>
  );
}
