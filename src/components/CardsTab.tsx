import React, { useState } from "react";
import { 
  Plus, Eye, EyeOff, Lock, Unlock, ShieldAlert,
  Sliders, Globe, Zap, Check, Landmark, ShieldCheck
} from "lucide-react";
import { VirtualCard } from "../types";

interface CardsTabProps {
  cards: VirtualCard[];
  onToggleFreeze: (cardId: string) => void;
  onUpdateLimit: (cardId: string, limit: number) => void;
  onToggleInternational: (cardId: string) => void;
  onToggleAtm: (cardId: string) => void;
  onIssueVirtualCard: (color: any, limit: number, holderName: string) => void;
}

export default function CardsTab({
  cards,
  onToggleFreeze,
  onUpdateLimit,
  onToggleInternational,
  onToggleAtm,
  onIssueVirtualCard
}: CardsTabProps) {
  const [showCreator, setShowCreator] = useState(false);
  const [selectedColor, setSelectedColor] = useState<any>("carbon");
  const [cardLimit, setCardLimit] = useState("5000");
  const [customHolder, setCustomHolder] = useState("PAUL NWOSU");
  
  const [showCVVMap, setShowCVVMap] = useState<Record<string, boolean>>({});

  const handleCreateVirtualCard = (e: React.FormEvent) => {
    e.preventDefault();
    const lim = parseFloat(cardLimit);
    if (isNaN(lim) || lim <= 0) return;

    onIssueVirtualCard(selectedColor, lim, customHolder || "PAUL NWOSU");
    setShowCreator(false);
    setSelectedColor("carbon");
    setCardLimit("5000");
  };

  const toggleCVVMask = (cardId: string) => {
    setShowCVVMap(prev => ({
      ...prev,
      [cardId]: !prev[cardId]
    }));
  };

  const getCardStyle = (color: string) => {
    switch (color) {
      case "platinum":
        return "bg-gradient-to-tr from-slate-300 via-slate-100 to-slate-400 text-slate-900 shadow-slate-100/10";
      case "gold":
        return "bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-700 text-slate-950 shadow-yellow-600/10";
      case "sapphire":
        return "bg-gradient-to-tr from-blue-900 via-blue-600 to-indigo-750 text-white shadow-blue-600/20";
      case "emerald":
        return "bg-gradient-to-tr from-emerald-900 via-emerald-600 to-teal-850 text-white shadow-emerald-600/20";
      case "carbon":
      default:
        return "bg-gradient-to-tr from-slate-900 via-slate-800 to-slate-950 text-slate-100 shadow-slate-950 border border-slate-800";
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold font-display text-white">Virtual Card Firewall</h2>
          <p className="text-xs text-slate-400">Deploy instant, tokenized card firewalls for isolated checkouts</p>
        </div>
        <button 
          onClick={() => setShowCreator(!showCreator)}
          className="px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-850 rounded-xl text-xs font-semibold text-white transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-blue-400" />
          <span>Provision Instant Card</span>
        </button>
      </div>

      {/* Card Creator Area */}
      {showCreator && (
        <div className="p-5 rounded-xl bg-slate-900/95 border border-slate-850 space-y-4 animate-fade-in max-w-2xl">
          <h3 className="text-sm font-semibold text-white font-display">Provision Tokenized Virtual Card</h3>
          <form onSubmit={handleCreateVirtualCard} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Cardholder Signatory</label>
                <input 
                  type="text"
                  required
                  value={customHolder}
                  onChange={(e) => setCustomHolder(e.target.value)}
                  placeholder="PAUL NWOSU"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Spend Limit Ceiling (USD)</label>
                <input 
                  type="number"
                  required
                  value={cardLimit}
                  onChange={(e) => setCardLimit(e.target.value)}
                  placeholder="5000"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs outline-none focus:border-blue-500"
                />
              </div>
            </div>

            {/* Color Swatches */}
            <div className="space-y-2">
              <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Select Carbon/Glow Style</label>
              <div className="flex gap-3">
                {[
                  { id: "carbon", label: "Carbon Dark", class: "bg-slate-900 border border-slate-800" },
                  { id: "sapphire", label: "Sapphire Blue", class: "bg-blue-600" },
                  { id: "emerald", label: "Emerald Gate", class: "bg-emerald-600" },
                  { id: "gold", label: "Sovereign Gold", class: "bg-amber-500" },
                  { id: "platinum", label: "Brushed Platinum", class: "bg-slate-200" }
                ].map((color) => (
                  <button 
                    key={color.id}
                    type="button"
                    onClick={() => setSelectedColor(color.id)}
                    className={`px-3 py-2 text-[10px] rounded-lg font-mono font-bold transition-all relative ${color.class} ${
                      selectedColor === color.id ? "ring-2 ring-blue-500 scale-105 text-white" : "opacity-60 text-slate-350 hover:opacity-100"
                    }`}
                  >
                    {color.label}
                    {selectedColor === color.id && <Check className="w-3 h-3 absolute -top-1 -right-1 bg-blue-500 rounded-full" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button 
                type="button" 
                onClick={() => setShowCreator(false)}
                className="px-4 py-2 border border-slate-800 text-xs text-slate-400 rounded-xl hover:text-white"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-5 py-2 bg-gradient-to-r from-blue-600 to-indigo-650 text-xs font-bold text-white rounded-xl shadow shadow-blue-900"
              >
                Deploy Tokenized Card
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid of Cards & Control Panels */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Render Cards sequentially */}
        {cards.map((card) => {
          const cardBackgroundClass = getCardStyle(card.color);
          const iscvvVis = showCVVMap[card.id] || false;

          return (
            <div 
              key={card.id}
              className="glass-panel rounded-2xl p-5 border border-slate-900 hover:border-slate-800 transition-all flex flex-col justify-between space-y-6"
            >
              
              {/* Premium Card graphic representation */}
              <div className={`aspect-[1.586/1] rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between shadow-2xl transition-transform duration-500 hover:scale-[1.02] cursor-pointer ${cardBackgroundClass}`}>
                {/* Chip logo */}
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[9px] tracking-widest font-mono font-medium block uppercase opacity-75">BANK BITACHON</span>
                    <span className="text-[7px] tracking-widest font-mono block opacity-50">VIRTUAL TERMINAL</span>
                  </div>
                  <Landmark className={`w-5 h-5 opacity-80 ${card.color === "platinum" || card.color === "gold" ? "text-slate-900" : "text-white"}`} />
                </div>

                {/* Card Number masked */}
                <div className="space-y-1">
                  <span className="block font-mono text-base tracking-widest font-semibold">
                    {card.frozen ? "•••• •••• •••• ••••" : card.cardNumber}
                  </span>
                  <div className="flex justify-between items-center text-[10px] font-mono opacity-80">
                    <div>
                      <span className="block text-[6px] opacity-50 uppercase">Expiry</span>
                      <span>{card.expiryDate}</span>
                    </div>
                    <div>
                      <span className="block text-[6px] opacity-50 uppercase">CVV SECURITY</span>
                      <div className="flex items-center gap-1">
                        <span>{iscvvVis && !card.frozen ? card.cvv : "•••"}</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); toggleCVVMask(card.id); }}
                          className="hover:scale-105"
                        >
                          {iscvvVis ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cardholder name */}
                <div className="flex justify-between items-end">
                  <span className="font-mono text-xs tracking-wider uppercase font-semibold">
                    {card.holderName}
                  </span>
                  <span className="text-[7px] font-mono tracking-widest block opacity-50">VISA PREMIER</span>
                </div>

                {/* State Frozen label overlay */}
                {card.frozen && (
                  <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center space-y-1.5 animate-fade-in text-red-500">
                    <Lock className="w-6 h-6 text-red-500" />
                    <span className="text-xs font-mono tracking-widest font-bold uppercase">CARD FROZEN</span>
                  </div>
                )}
              </div>

              {/* Sliders Control Board (Actions panel under the graphic card) */}
              <div className="space-y-4 pt-1">
                <div className="space-y-1.5 pb-2.5 border-b border-slate-950/85">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">Capacity consumption:</span>
                    <span className="text-slate-300">${card.spent} / ${card.limit}</span>
                  </div>
                  {/* HTML Range Indicator */}
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                    <div 
                      className="h-full bg-blue-500 rounded-full transition-all"
                      style={{ width: `${Math.min((card.spent / card.limit) * 100, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Individual strict Control Toggles */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold text-slate-200">Terminal Firewall State</span>
                      <p className="text-[10px] text-slate-500 leading-none">Freeze card transactions immediately</p>
                    </div>
                    <button 
                      onClick={() => onToggleFreeze(card.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                        card.frozen 
                          ? "bg-red-950/30 text-red-500 border border-red-900/30" 
                          : "bg-green-950/30 text-green-500 border border-green-900/30"
                      }`}
                    >
                      {card.frozen ? "Frozen [LOCKED]" : "Active [SECURE]"}
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold text-slate-200">Cross-Border Web Channels</span>
                      <p className="text-[10px] text-slate-500 leading-none">Allow international checkouts</p>
                    </div>
                    <button 
                      onClick={() => onToggleInternational(card.id)}
                      disabled={card.frozen}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                        card.intlEnabled 
                          ? "bg-slate-900 text-blue-400 border border-blue-900/20" 
                          : "bg-slate-950 text-slate-600"
                      }`}
                    >
                      {card.intlEnabled ? "ALLOW" : "BLOCK"}
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <span className="text-xs font-semibold text-slate-200">Hardware ATM Clearing</span>
                      <p className="text-[10px] text-slate-500 leading-none">Toggle localized ATM cash withdrawals</p>
                    </div>
                    <button 
                      onClick={() => onToggleAtm(card.id)}
                      disabled={card.frozen}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                        card.atmEnabled 
                          ? "bg-slate-900 text-indigo-400 border border-indigo-900/20" 
                          : "bg-slate-950 text-slate-600"
                      }`}
                    >
                      {card.atmEnabled ? "OK" : "DISABLED"}
                    </button>
                  </div>
                </div>

                {/* Adjust Limit inline tool */}
                <div className="flex gap-2 pt-2">
                  <div className="relative flex-1">
                    <input 
                      type="number"
                      placeholder="New monthly limit..."
                      className="w-full bg-slate-950 border border-slate-900 text-xs rounded-xl px-3 py-2 text-slate-200 focus:border-slate-800 outline-none"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          const val = parseFloat((e.target as HTMLInputElement).value);
                          if (!isNaN(val) && val > 0) {
                            onUpdateLimit(card.id, val);
                            alert(`Limit rebalanced: Card ceiling adjusted to $${val.toLocaleString()}`);
                            (e.target as HTMLInputElement).value = "";
                          }
                        }
                      }}
                    />
                    <span className="absolute right-3 top-2.5 text-[9px] font-mono text-slate-500 uppercase">ENTER</span>
                  </div>
                </div>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
