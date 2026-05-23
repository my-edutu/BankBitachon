import React, { useState } from "react";
import { 
  TrendingUp, ArrowUpRight, ArrowDownLeft, RefreshCw, 
  Layers, Search, Check, Info, Sparkles, CircleDollarSign
} from "lucide-react";
import { InvestmentAsset, Currency } from "../types";

interface InvestmentTabProps {
  investments: InvestmentAsset[];
  balances: any;
  onTradeAsset: (assetId: string, shares: number, action: "buy" | "sell") => boolean;
}

export default function InvestmentTab({
  investments,
  balances,
  onTradeAsset
}: InvestmentTabProps) {
  const [selectedAssetId, setSelectedAssetId] = useState<string>("inv-1");
  const [tradeAmountShares, setTradeAmountShares] = useState("5");
  
  const currentAsset = investments.find(inv => inv.id === selectedAssetId) || investments[0];

  const handleExecuteTrade = (action: "buy" | "sell") => {
    const qty = parseFloat(tradeAmountShares);
    if (isNaN(qty) || qty <= 0) return;

    const success = onTradeAsset(currentAsset.id, qty, action);
    if (success) {
      alert(`Trade Execution Signature completed: ${action.toUpperCase()} ${qty} shares of ${currentAsset.ticker} successfully recorded in sandbox portfolio.`);
      setTradeAmountShares("5");
    } else {
      alert("Trade Execution Denied: Insufficient cash balance or asset holdings to process this order.");
    }
  };

  // Generate responsive customized sparkline coordinates based on asset properties and price
  const generateSparklineCoords = (price: number, change: number) => {
    const baseline = 40;
    const points = [];
    const step = 20;

    // Seed variations slightly based on current price percentage change
    for (let i = 0; i < 11; i++) {
      const offset = Math.sin(i * 1.2) * 12 + (i === 10 ? change * 2.5 : 0);
      points.push(`${i * step},${baseline - offset}`);
    }

    return points.join(" ");
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      
      {/* Tab Title */}
      <div>
        <h2 className="text-xl font-bold font-display text-white">High-Speed Asset Allocations</h2>
        <p className="text-xs text-slate-400">Deploy capital into yield-bearing Treasury bonds, tech stocks, or digital commodities</p>
      </div>

      {/* Main split: 1. Asset selection list with tickers | 2. Interactive Chart detail & trade pane */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Assets ledger */}
        <div className="lg:col-span-1 glass-panel p-4 rounded-2xl border border-slate-900 space-y-4">
          <h3 className="text-xs font-mono text-slate-500 uppercase tracking-widest block pb-2 border-b border-slate-900/60">
            Approved Investment Catalog
          </h3>

          <div className="space-y-2.5 max-h-[450px] overflow-y-auto">
            {investments.map((asset) => (
              <div 
                key={asset.id}
                onClick={() => setSelectedAssetId(asset.id)}
                className={`p-3 rounded-xl border transition-all cursor-pointer ${
                  selectedAssetId === asset.id 
                    ? "bg-blue-950/20 border-blue-900/30 glow-card-blue" 
                    : "bg-slate-950/90 border-slate-9ml/10 hover:border-slate-900"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-xs font-semibold text-slate-200 block font-display">{asset.name}</span>
                    <span className="text-[10px] text-slate-500 font-mono font-medium">{asset.ticker} • {asset.category}</span>
                  </div>
                  <span className={`text-[10px] font-semibold font-mono ${
                    asset.change24h >= 0 ? "text-emerald-400" : "text-slate-400"
                  }`}>
                    {asset.change24h >= 0 ? `+${asset.change24h}%` : `${asset.change24h}%`}
                  </span>
                </div>

                <div className="flex justify-between items-center pt-2.5 mt-2 border-t border-slate-900/60 text-[10px] text-slate-400">
                  <span>Price: ${asset.price.toLocaleString()}</span>
                  <span className={`px-1.5 py-0.25 rounded font-mono font-bold uppercase text-[8px] ${
                    asset.aiSuggestion === "Buy" ? "bg-emerald-950/40 text-emerald-500" : "bg-amber-955/30 text-amber-500"
                  }`}>
                    AI Sug: {asset.aiSuggestion}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Chart & Trading Desk */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-900 space-y-6 flex flex-col justify-between">
          
          {/* Header element of selected asset */}
          <div className="flex justify-between items-start flex-wrap gap-4 pb-4 border-b border-slate-900/60">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-bold font-display text-white">{currentAsset.name}</span>
                <span className="text-xs font-mono text-slate-500">[{currentAsset.ticker}]</span>
              </div>
              <p className="text-xs text-slate-500 font-mono leading-none">Security category: {currentAsset.category} • Risk level: <span className="text-amber-500 font-bold">{currentAsset.riskLevel}</span></p>
            </div>

            <div className="text-right">
              <span className="block text-2xl font-bold text-emerald-400 font-mono">${currentAsset.price.toLocaleString()}</span>
              <span className="text-[10px] text-slate-500 font-mono uppercase block">MARKET UNIT VALUE (USD)</span>
            </div>
          </div>

          {/* Interactive SVG Chart representation simulating candles/trends */}
          <div className="p-4 rounded-xl bg-slate-955/60 border border-slate-900/60 relative overflow-hidden h-48 select-none">
            <div className="absolute top-4 left-4 flex gap-1.5 items-center">
              <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-widest">
                Bitachon Yield Analyzer graph (7d variance)
              </span>
            </div>

            {/* SVG line */}
            <svg className="w-full h-full pt-10" viewBox="0 0 200 48" preserveAspectRatio="none">
              <g fill="none" strokeWidth="2">
                <line x1="0" y1="20" x2="200" y2="20" stroke="rgba(255,255,255,0.05)" strokeDasharray="4,4" />
                <path 
                  d={`M ${generateSparklineCoords(currentAsset.price, currentAsset.change24h)}`} 
                  stroke={currentAsset.change24h >= 0 ? "#10b981" : "#cfd3e0"} 
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
            </svg>
            
            <div className="absolute bottom-3 left-4 right-4 flex justify-between text-[10px] text-slate-600 font-mono">
              <span>Day 1</span>
              <span>Day 4</span>
              <span>Day 7 (Value: ${currentAsset.price.toLocaleString()})</span>
            </div>
          </div>

          {/* Trading Execution Console */}
          <div className="p-4 bg-slate-950 border border-slate-900/80 rounded-2xl grid md:grid-cols-2 gap-6 items-center">
            
            <div className="space-y-3">
              <label className="block text-xs font-semibold text-slate-200">Sandbox Holdings Diagnostic</label>
              <div className="space-y-1.5 text-xs text-slate-400 font-mono">
                <div className="flex justify-between border-b border-slate-1000 pb-1">
                  <span>Your active shares:</span>
                  <strong className="text-white">{currentAsset.holdings ? currentAsset.holdings : "0.00"} UNITS</strong>
                </div>
                <div className="flex justify-between border-b border-slate-1000 pb-1">
                  <span>Current holding value:</span>
                  <strong className="text-emerald-400">${((currentAsset.holdings || 0) * currentAsset.price).toLocaleString(undefined, { maximumFractionDigits: 2 })}</strong>
                </div>
                <div className="flex justify-between">
                  <span>Available USD cash:</span>
                  <strong className="text-white">${balances.find((b: any) => b.currency === Currency.USD)?.balance.toLocaleString()}</strong>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest">Share Quantity</label>
                  <span className="text-[10px] font-mono text-blue-400">Total: ${((parseFloat(tradeAmountShares) || 0) * currentAsset.price).toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                </div>
                <input 
                  type="number"
                  placeholder="e.g. 5"
                  value={tradeAmountShares}
                  onChange={(e) => setTradeAmountShares(e.target.value)}
                  className="w-full bg-slate-1000 border border-slate-900 focus:border-slate-800 outline-none text-xs rounded-xl px-3 py-2 text-slate-200"
                />
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => handleExecuteTrade("sell")}
                  className="flex-1 py-2 bg-slate-900 hover:bg-slate-850 text-xs font-semibold rounded-xl text-slate-350 border border-slate-850 flex items-center justify-center gap-1 active:scale-95 transition-all"
                >
                  <ArrowDownLeft className="w-3.5 h-3.5 text-slate-400" />
                  <span>Sell Share</span>
                </button>
                <button 
                  onClick={() => handleExecuteTrade("buy")}
                  className="flex-1 py-2 bg-gradient-to-r from-blue-700 to-indigo-650 hover:from-blue-600 rounded-xl text-xs font-bold text-white shadow shadow-blue-900 flex items-center justify-center gap-1 active:scale-95 transition-all"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Buy Share</span>
                </button>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
