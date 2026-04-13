import React, { useState, useMemo, useEffect } from 'react';
import { Weapon, Attachment, ATTACHMENTS, AttachmentType } from '@/src/data/weapons';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, ChevronsUp, ChevronsDown, X, Info, Settings2, ShieldAlert } from 'lucide-react';
import { DamageShowcase } from './DamageShowcase';

interface GunsmithProps {
  weapon: Weapon;
  onBack: () => void;
}

export function Gunsmith({ weapon, onBack }: GunsmithProps) {
  const [selectedAttachments, setSelectedAttachments] = useState<Record<AttachmentType, Attachment | null>>({
    'Muzzle': null,
    'Barrel': null,
    'Optic': null,
    'Stock': null,
    'Perk': null,
    'Laser': null,
    'Underbarrel': null,
    'Rear Grip': null,
    'Ammunition': null
  });

  useEffect(() => {
    setSelectedAttachments({
      'Muzzle': null,
      'Barrel': null,
      'Optic': null,
      'Stock': null,
      'Perk': null,
      'Laser': null,
      'Underbarrel': null,
      'Rear Grip': null,
      'Ammunition': null
    });
  }, [weapon.id]);

  const weaponSpecificAttachments = useMemo(() => {
    const map = new Map<string, Attachment>();
    // First pass: global attachments
    ATTACHMENTS.forEach(a => {
      if (!a.exclusiveTo) {
        map.set(`${a.type}-${a.id}`, a);
      }
    });
    // Second pass: exclusive attachments for this weapon (they overwrite globals)
    ATTACHMENTS.forEach(a => {
      if (a.exclusiveTo?.includes(weapon.id)) {
        map.set(`${a.type}-${a.id}`, a);
      }
    });
    return Array.from(map.values());
  }, [weapon.id]);

  const attachmentsList = useMemo(() => Object.values(selectedAttachments).filter((a): a is Attachment => a !== null), [selectedAttachments]);

  const damageBonus = useMemo(() => {
    let bonus = 0;
    attachmentsList.forEach(a => {
      a.pros?.forEach(pro => {
        if (pro.includes('+') && pro.includes('Damage') && !pro.includes('Damage Range')) {
          const match = pro.match(/\+(\d+)/);
          if (match) bonus += parseInt(match[1]);
        }
      });
    });
    return bonus;
  }, [attachmentsList]);

  const hasMultiplier = useMemo(() => {
    return attachmentsList.some(a => a.pros?.some(pro => pro.includes('Bodypart Damage Multiplier')));
  }, [attachmentsList]);

  const modifiedMultipliers = useMemo(() => {
    let m = { ...weapon.multipliers };
    attachmentsList.forEach(a => {
      if (a.multiplierOverrides) {
        m = { ...m, ...a.multiplierOverrides };
      }
    });
    return m;
  }, [weapon.multipliers, attachmentsList]);

  const rangeMultiplier = useMemo(() => {
    let multiplier = 1;
    attachmentsList.forEach(a => {
      a.pros?.forEach(pro => {
        if (pro.includes('Damage Range')) {
          const match = pro.match(/([+-]?\d+(\.\d+)?)%/);
          if (match) {
            multiplier += parseFloat(match[1]) / 100;
          }
        }
      });
      a.cons?.forEach(con => {
        if (con.includes('Damage Range')) {
          const match = con.match(/([+-]?\d+(\.\d+)?)%/);
          if (match) {
            multiplier += parseFloat(match[1]) / 100;
          }
        }
      });
    });
    return multiplier;
  }, [attachmentsList]);

  const modifiedRanges = useMemo(() => {
    let r = weapon.ranges.map(range => ({ 
      ...range,
      distance: range.distance === 999 ? 999 : Math.round((range.distance * rangeMultiplier + Number.EPSILON) * 10) / 10
    }));
    attachmentsList.forEach(a => {
      if (a.rangeOverrides) {
        a.rangeOverrides.forEach(override => {
          if (r[override.index]) {
            r[override.index] = { ...r[override.index], baseDamage: override.baseDamage };
          }
        });
      }
    });
    return r;
  }, [weapon.ranges, attachmentsList, rangeMultiplier]);

  const adsSpreadMultiplier = useMemo(() => {
    let multiplier = 1;
    attachmentsList.forEach(a => {
      a.pros?.forEach(pro => {
        if (pro.includes('ADS Bullet Spread')) {
          const match = pro.match(/([+-]?\d+(\.\d+)?)%/);
          if (match) multiplier += parseFloat(match[1]) / 100;
        }
      });
      a.cons?.forEach(con => {
        if (con.includes('ADS Bullet Spread')) {
          const match = con.match(/([+-]?\d+(\.\d+)?)%/);
          if (match) multiplier += parseFloat(match[1]) / 100;
        }
      });
    });
    return multiplier;
  }, [attachmentsList]);

  const hipfireSpreadMultiplier = useMemo(() => {
    let multiplier = 1;
    attachmentsList.forEach(a => {
      a.pros?.forEach(pro => {
        if (pro.includes('Hipfire Bullet Spread')) {
          const match = pro.match(/([+-]?\d+(\.\d+)?)%/);
          if (match) multiplier += parseFloat(match[1]) / 100;
        }
      });
      a.cons?.forEach(con => {
        if (con.includes('Hipfire Bullet Spread')) {
          const match = con.match(/([+-]?\d+(\.\d+)?)%/);
          if (match) multiplier += parseFloat(match[1]) / 100;
        }
      });
    });
    return multiplier;
  }, [attachmentsList]);

  const modifiedAdsSpread = useMemo(() => ({
    max: Math.round((weapon.adsSpread.max * adsSpreadMultiplier + Number.EPSILON) * 10) / 10,
    initial: Math.round((weapon.adsSpread.initial * adsSpreadMultiplier + Number.EPSILON) * 10) / 10
  }), [weapon.adsSpread, adsSpreadMultiplier]);

  const modifiedHipfireSpread = useMemo(() => ({
    max: Math.round((weapon.hipfireSpread.max * hipfireSpreadMultiplier + Number.EPSILON) * 10) / 10,
    initial: Math.round((weapon.hipfireSpread.initial * hipfireSpreadMultiplier + Number.EPSILON) * 10) / 10
  }), [weapon.hipfireSpread, hipfireSpreadMultiplier]);

  const modifiedBurstStats = useMemo(() => {
    let stats = weapon.burstStats ? { ...weapon.burstStats } : undefined;
    
    // Find the last attachment that provides a burst override (or null to disable)
    const burstOverrideAttachment = [...attachmentsList].reverse().find(a => a.burstStatsOverride !== undefined);
    
    if (burstOverrideAttachment) {
      if (burstOverrideAttachment.burstStatsOverride === null) {
        stats = undefined;
      } else {
        stats = {
          shotsPerBurst: burstOverrideAttachment.burstStatsOverride.shotsPerBurst ?? stats?.shotsPerBurst ?? 1,
          fireIntervalInBurst: burstOverrideAttachment.burstStatsOverride.fireIntervalInBurst ?? stats?.fireIntervalInBurst ?? 0,
          delayBetweenBursts: burstOverrideAttachment.burstStatsOverride.delayBetweenBursts ?? stats?.delayBetweenBursts ?? 0
        };
      }
    }
    
    return stats;
  }, [weapon.burstStats, attachmentsList]);

  const modifiedFireInterval = useMemo(() => {
    const override = attachmentsList.find(a => a.fireIntervalOverride !== undefined);
    if (override) return override.fireIntervalOverride;
    
    if (modifiedBurstStats) {
      return modifiedBurstStats.fireIntervalInBurst;
    }
    
    return weapon.fireInterval;
  }, [weapon.fireInterval, attachmentsList, modifiedBurstStats]);

  const recoilMultipliers = useMemo(() => {
    let vertical = 1;
    let horizontal = 1;
    attachmentsList.forEach(a => {
      const process = (text: string) => {
        const match = text.match(/([+-]?\d+(\.\d+)?)%/);
        if (match) {
          const val = parseFloat(match[1]) / 100;
          if (text.includes('Vertical Recoil')) vertical += val;
          if (text.includes('Horizontal Recoil')) horizontal += val;
        }
      };
      a.pros?.forEach(process);
      a.cons?.forEach(process);
    });
    return { vertical, horizontal };
  }, [attachmentsList]);

  const modifiedVerticalRecoil = useMemo(() => 
    Number((weapon.verticalRecoil * recoilMultipliers.vertical).toFixed(2)), 
    [weapon.verticalRecoil, recoilMultipliers.vertical]
  );

  const modifiedHorizontalRecoil = useMemo(() => 
    Number((weapon.horizontalRecoil * recoilMultipliers.horizontal).toFixed(2)), 
    [weapon.horizontalRecoil, recoilMultipliers.horizontal]
  );

  const statsMultipliers = useMemo(() => {
    let adsTimeMult = 1;
    let moveSpeedMult = 1;
    let adsMoveSpeedMult = 1;
    let sprintToFireMult = 1;
    let reloadTimeMult = 1;
    let hitFlinchMult = 1;
    let bulletImpactMult = 1;
    let magCapBonus = 0;

    attachmentsList.forEach(a => {
      const processStat = (text: string, isPro: boolean) => {
        const valueMatch = text.match(/([+-]?\d+(\.\d+)?)%/);
        const capMatch = text.match(/([+-]\d+)\s+Magazine Capacity/);
        const value = valueMatch ? parseFloat(valueMatch[1]) / 100 : 0;

        if (text.includes('ADS Time')) adsTimeMult += value;
        if (text.includes('Movement Speed') && !text.includes('ADS Movement Speed')) moveSpeedMult += value;
        if (text.includes('ADS Movement Speed')) adsMoveSpeedMult += value;
        if (text.includes('Sprint-to-Fire Delay')) sprintToFireMult += value;
        if (text.includes('Reload Time')) reloadTimeMult += value;
        if (text.includes('Hit Flinch')) hitFlinchMult += value;
        if (text.includes('Bullet Impact')) bulletImpactMult += value;
        if (capMatch) magCapBonus += parseInt(capMatch[1]);
      };

      a.pros?.forEach(p => processStat(p, true));
      a.cons?.forEach(c => processStat(c, false));
    });

    return { 
      adsTimeMult, 
      moveSpeedMult, 
      adsMoveSpeedMult, 
      sprintToFireMult, 
      reloadTimeMult, 
      hitFlinchMult, 
      bulletImpactMult,
      magCapBonus 
    };
  }, [attachmentsList]);

  const modifiedStats = useMemo(() => {
    const { 
      adsTimeMult, 
      moveSpeedMult, 
      adsMoveSpeedMult, 
      sprintToFireMult, 
      reloadTimeMult, 
      hitFlinchMult, 
      bulletImpactMult,
      magCapBonus 
    } = statsMultipliers;

    return {
      adsTime: Math.round(weapon.adsTime * adsTimeMult),
      movementSpeed: Number((weapon.movementSpeed * moveSpeedMult).toFixed(2)),
      sprintSpeed: Number((weapon.sprintSpeed * moveSpeedMult).toFixed(2)),
      adsMovementSpeed: Number((weapon.adsMovementSpeed * moveSpeedMult * adsMoveSpeedMult).toFixed(2)),
      sprintToFire: Math.round(weapon.sprintToFire * sprintToFireMult),
      magCapacity: weapon.magCapacity + magCapBonus,
      reloadTime: Number((weapon.reloadTime * reloadTimeMult).toFixed(2)),
      emptyReloadTime: Number((weapon.emptyReloadTime * reloadTimeMult).toFixed(2)),
      hitFlinch: Number((weapon.hitFlinch * hitFlinchMult).toFixed(2)),
      bulletImpact: {
        base: Number((weapon.bulletImpact.base * bulletImpactMult).toFixed(2)),
        bonus: Number((weapon.bulletImpact.bonus * bulletImpactMult).toFixed(2))
      }
    };
  }, [weapon, statsMultipliers]);

  const handleAttachmentChange = (type: AttachmentType, attachmentId: string | null) => {
    if (attachmentId === null) {
      setSelectedAttachments(prev => ({ ...prev, [type]: null }));
      return;
    }
    const attachment = weaponSpecificAttachments.find(a => a.id === attachmentId && a.type === type) || null;
    setSelectedAttachments(prev => ({ ...prev, [type]: attachment }));
  };

  const attachmentCount = attachmentsList.length;

  const disabledSlots = useMemo(() => {
    const disabled = new Set<AttachmentType>();
    attachmentsList.forEach(a => {
      a.disabledSlots?.forEach(slot => disabled.add(slot));
    });
    return disabled;
  }, [attachmentsList]);

  useEffect(() => {
    const toClear: AttachmentType[] = [];
    disabledSlots.forEach(slot => {
      if (selectedAttachments[slot]) {
        toClear.push(slot);
      }
    });

    if (toClear.length > 0) {
      setSelectedAttachments(prev => {
        const next = { ...prev };
        toClear.forEach(slot => {
          next[slot] = null;
        });
        return next;
      });
    }
  }, [disabledSlots, selectedAttachments]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} className="text-zinc-400 hover:text-black hover:bg-white transition-colors">
          <ArrowLeft size={20} />
        </Button>
        <div>
          <h2 className="text-3xl font-black uppercase italic tracking-tighter text-white">
            {weapon.name} <span className="text-yellow-500">Gunsmith</span>
          </h2>
          <p className="text-zinc-500 text-sm font-mono uppercase">{weapon.category}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Weapon Preview & Active Attachments */}
        <div className="lg:col-span-7 space-y-6">
          <Card className="bg-zinc-950 border-zinc-800 overflow-hidden relative">
            <div className="aspect-video relative">
              <img 
                src={weapon.image} 
                alt={weapon.name} 
                className="w-full h-full object-contain p-8"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 right-4 flex gap-2">
                <Badge 
                  variant="outline" 
                  className={`backdrop-blur-md border-zinc-700 transition-colors ${
                    attachmentCount >= 5 
                      ? 'bg-yellow-500/20 text-yellow-500 border-yellow-500/50' 
                      : 'bg-black/40 text-zinc-400'
                  }`}
                >
                  Attachments: {attachmentCount}/5
                </Badge>
              </div>
            </div>
            <Separator className="bg-zinc-800" />
            <CardContent className="p-6">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-lg font-black uppercase italic text-zinc-400 flex items-center gap-2">
                    <Settings2 size={18} /> Build Summary
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {attachmentsList.length === 0 ? (
                      <p className="text-zinc-600 text-xs italic">No attachments equipped. Select parts from the right panel to modify your weapon.</p>
                    ) : (
                      attachmentsList.map(a => (
                        <div key={a.id} className="bg-zinc-900 p-3 rounded-lg border border-zinc-800">
                          <div className="flex justify-between items-start mb-1">
                            <span className="text-[10px] font-mono text-yellow-500 uppercase">{a.type}</span>
                          </div>
                          <div className="text-sm font-bold text-white">{a.name}</div>
                          <div className="mt-2 space-y-1">
                            {a.pros?.map((pro, i) => (
                              <div key={i} className="text-xs text-green-400 flex items-center gap-1">
                                <ChevronsUp size={10} /> {pro}
                              </div>
                            ))}
                            {a.cons?.map((con, i) => (
                              <div key={i} className="text-xs text-red-400 flex items-center gap-1">
                                <ChevronsDown size={10} /> {con}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>

                <Separator className="bg-zinc-800" />

                <div className="space-y-4">
                  <h3 className="text-lg font-black uppercase italic text-zinc-400 flex items-center gap-2">
                    <ShieldAlert size={18} /> Ballistics Analysis
                  </h3>
                  <DamageShowcase 
                    multipliers={modifiedMultipliers}
                    ranges={modifiedRanges}
                    adsSpread={modifiedAdsSpread}
                    hipfireSpread={modifiedHipfireSpread}
                    fireInterval={modifiedFireInterval}
                    burstStats={modifiedBurstStats}
                    adsTime={modifiedStats.adsTime}
                    movementSpeed={modifiedStats.movementSpeed}
                    sprintSpeed={modifiedStats.sprintSpeed}
                    adsMovementSpeed={modifiedStats.adsMovementSpeed}
                    sprintToFire={modifiedStats.sprintToFire}
                    magCapacity={modifiedStats.magCapacity}
                    reloadTime={modifiedStats.reloadTime}
                    emptyReloadTime={modifiedStats.emptyReloadTime}
                    hitFlinch={modifiedStats.hitFlinch}
                    bulletImpact={modifiedStats.bulletImpact}
                    damageBonus={damageBonus} 
                    hasMultiplier={hasMultiplier}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Attachment Selection */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-2xl font-black text-white uppercase tracking-tight italic">Attachments</h3>
          <div className="space-y-4">
            {weapon.availableAttachments.map((type) => {
              const selected = selectedAttachments[type];
              const options = weaponSpecificAttachments.filter(a => a.type === type);
              
              return (
                <div key={type} className="space-y-2 pb-2">
                  <label className={`text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${disabledSlots.has(type) ? 'text-zinc-600' : 'text-zinc-400'}`}>
                    <span className={`w-1 h-3 rounded-full ${disabledSlots.has(type) ? 'bg-zinc-700' : 'bg-yellow-500'}`}></span>
                    {type} {disabledSlots.has(type) && <span className="text-[10px] lowercase font-normal italic">(Blocked)</span>}
                  </label>
                  <div className="flex gap-2">
                    <Select 
                      value={selected?.id || "None"} 
                      onValueChange={(val) => handleAttachmentChange(type, val === "None" ? null : val)}
                      disabled={(attachmentCount >= 5 && !selected) || disabledSlots.has(type)}
                    >
                      <SelectTrigger className="w-full bg-zinc-900 border-zinc-800 text-white focus:ring-yellow-500/50">
                        <SelectValue placeholder={`Select ${type}`} />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-900 border-zinc-800 text-white min-w-[240px]">
                        <SelectItem value="None" className="focus:bg-zinc-800">None</SelectItem>
                        {options.map(opt => (
                          <SelectItem key={opt.id} value={opt.id} className="focus:bg-zinc-800">
                            {opt.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {selected && (
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => handleAttachmentChange(type, null)}
                        className="text-zinc-500 hover:text-red-400"
                      >
                        <X size={16} />
                      </Button>
                    )}
                  </div>
                  {selected && (
                    <div className="mt-2 pl-3 border-l border-zinc-800 space-y-1">
                      {selected.pros?.map((pro, i) => (
                        <div key={i} className="text-xs text-green-400 flex items-center gap-1">
                          <ChevronsUp size={12} /> {pro}
                        </div>
                      ))}
                      {selected.cons?.map((con, i) => (
                        <div key={i} className="text-xs text-red-400 flex items-center gap-1">
                          <ChevronsDown size={12} /> {con}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
