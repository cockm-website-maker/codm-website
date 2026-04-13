import { Weapon } from '@/src/data/weapons';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X, ArrowLeft } from 'lucide-react';

interface ComparisonProps {
  weapons: Weapon[];
  onRemove: (id: string) => void;
  onBack: () => void;
}

export function Comparison({ weapons, onRemove, onBack }: ComparisonProps) {
  if (weapons.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-64 space-y-4">
        <p className="text-zinc-500">No weapons selected for comparison.</p>
        <Button onClick={onBack}>Go Back</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} className="text-zinc-400 hover:text-white">
            <ArrowLeft size={20} />
          </Button>
          <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white">
            Weapon <span className="text-yellow-500">Comparison</span>
          </h2>
        </div>
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-${Math.min(weapons.length, 3)} gap-6`}>
        {weapons.map((weapon) => (
          <Card key={weapon.id} className="bg-zinc-900 border-zinc-800 relative group overflow-hidden">
            <Button 
              variant="ghost" 
              size="icon" 
              className="absolute top-2 right-2 z-10 text-zinc-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => onRemove(weapon.id)}
            >
              <X size={16} />
            </Button>
            
            <div className="aspect-video bg-zinc-950 p-4">
              <img 
                src={weapon.image} 
                alt={weapon.name} 
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            
            <CardHeader className="p-4">
              <CardTitle className="text-xl font-bold text-white">{weapon.name}</CardTitle>
              <p className="text-xs font-mono text-zinc-500 uppercase">{weapon.category}</p>
            </CardHeader>
            
            <CardContent className="p-4 pt-0 space-y-4">
              <div className="bg-zinc-950 p-4 rounded-lg border border-zinc-800">
                <h4 className="text-[10px] font-mono text-zinc-500 uppercase mb-2">Weapon Profile</h4>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {weapon.description || "No description available for this weapon."}
                </p>
              </div>
              
              <div className="space-y-2">
                <h4 className="text-[10px] font-mono text-zinc-500 uppercase">Available Slots</h4>
                <div className="flex flex-wrap gap-1">
                  {weapon.availableAttachments.map(slot => (
                    <Badge key={slot} variant="outline" className="text-[9px] border-zinc-800 text-zinc-500">
                      {slot}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
