import { Weapon } from '@/src/data/weapons';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Target, Zap, Shield, Move, Crosshair, Map } from 'lucide-react';

interface WeaponCardProps {
  key?: string | number;
  weapon: Weapon;
  onSelect: (weapon: Weapon) => void;
  onCompare: (weapon: Weapon) => void;
  isComparing?: boolean;
}

export function WeaponCard({ weapon, onSelect, onCompare, isComparing }: WeaponCardProps) {
  return (
    <Card className="bg-zinc-900 border-zinc-800 hover:border-yellow-500/50 transition-all group overflow-visible mt-14">
      <div className="relative h-32 mt-2 flex items-center justify-center px-4">
        <img 
          src={weapon.image} 
          alt={weapon.name} 
          style={{ transform: `scale(${weapon.scale || 1})` }}
          className="w-auto h-full object-contain group-hover:scale-[1.1] transition-transform duration-500 drop-shadow-[0_20px_40px_rgba(0,0,0,0.9)] z-10"
          referrerPolicy="no-referrer"
        />
      </div>
      <CardHeader className="p-4 pb-0 gap-0">
        <CardTitle className="text-2xl font-black uppercase tracking-tighter text-white leading-none mb-1">{weapon.name}</CardTitle>
        <p className="text-xs font-bold uppercase tracking-[0.1em] text-zinc-400">
          {weapon.category}
        </p>
      </CardHeader>
      <CardFooter className="p-4 pt-0 flex gap-2 bg-transparent border-none">
        <Button 
          variant="outline" 
          className="flex-1 bg-zinc-800/50 border-zinc-700 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
          onClick={() => onSelect(weapon)}
        >
          Gunsmith
        </Button>
        <Button 
          variant={isComparing ? "default" : "secondary"}
          className={`px-4 font-bold uppercase tracking-wider text-[10px] transition-all ${
            isComparing 
              ? 'bg-yellow-500 hover:bg-yellow-600 text-black shadow-[0_0_15px_rgba(234,179,8,0.3)]' 
              : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-white'
          }`}
          onClick={() => onCompare(weapon)}
        >
          {isComparing ? "Selected" : "Compare"}
        </Button>
      </CardFooter>
    </Card>
  );
}
