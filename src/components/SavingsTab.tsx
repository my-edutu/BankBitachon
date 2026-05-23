import React, { useState } from "react";
import { 
  Plus, ShieldAlert, CheckCircle2, ChevronRight, Lock, 
  Unlock, PiggyBank, ArrowDownLeft, ArrowUpRight, Award, Trash2
} from "lucide-react";
import { Currency, SavingsVault } from "../types";

interface SavingsTabProps {
  vaults: SavingsVault[];
  balances: any;
  onAddVault: (vault: Omit<SavingsVault, "id" | "dateCreated">) => void;
  onAllocateFunds: (vaultId: string, amount: number, isAdding: boolean) => boolean;
  onDeleteVault: (vaultId: string) => void;
}

export default function SavingsTab({
  vaults,
  balances,
  onAddVault,
  onAllocateFunds,
  onDeleteVault
}: SavingsTabProps) {
  const [showCreate, setShowCreate] = useState(false);
  const [newName, setNewName] = useState("");
  const [newTarget, setNewTarget] = useState("");
  const [newCategory, setNewCategory] = useState<any>("Emergency");
  
  const [allocateOpen, setAllocateOpen] = useState<string | null>(null);
  const [allocAmount, setAllocAmount] = useState("");
  const [allocDirectAdd, setAllocDirectAdd] = useState(true);

  // Quick total USD helper
  const totalSaved = vaults.reduce((su, item) => su + item.currentAmount, 0);

  const handleCreateVault = (e: React.FormEvent) => {
    e.preventDefault();
    const tar = parseFloat(newTarget);
    if (newName.trim() === "" || isNaN(tar) || tar <= 0) return;

    onAddVault({
      name: newName,
      targetAmount: tar,
      currentAmount: 0,
      category: newCategory,
    });

    setNewName("");
    setNewTarget("");
    setShowCreate(false);
  };

  const handleFundAdjustment = (vId: string) => {
    const amt = parseFloat(allocAmount);
    if (isNaN(amt) || amt <= 0) return;

    const success = onAllocateFunds(vId, amt, allocDirectAdd);
    if (success) {
      setAllocateOpen(null);
      setAllocAmount("");
    } else {
      alert("Insufficient liquidity in primary USD wallet to execute this transfer.");
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      
      {/* Tab Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold font-display text-white">Savings Vaults</h2>
          <p className="text-xs text-slate-400">Lock, build, and compound your capital pools securely</p>
        </div>
        <button 
          onClick={() => setShowCreate(!showCreate)}
          className="px-4 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-850 rounded-xl text-xs font-semibold text-white transition-all flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-emerald-450" />
          <span>New Goal Vault</span>
        </button>
      </div>

      {/* Aggregate Savings Stat Card */}
      <div className="p-5 rounded-2xl glass-panel relative overflow-hidden border border-slate-900">
        <div className="flex justify-between items-baseline">
          <div>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">CONSOLIDATED COMMITTED LIQUIDITY</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold font-display text-white">
                ${totalSaved.toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </span>
              <span className="text-xs text-slate-500">USD Equivalent</span>
            </div>
          </div>
          <div className="hidden sm:flex text-right flex-col font-mono text-[10px] text-slate-500">
            <span>SAVINGS PIPELINE: ACTIVE</span>
            <span className="text-emerald-400 font-bold uppercase">Compound rate: 4.8% APY</span>
          </div>
        </div>
      </div>

      {/* Slide down Create Vault Panel */}
      {showCreate && (
        <div className="p-5 rounded-xl bg-slate-900/90 border border-slate-850/80 space-y-4 animate-fade-in">
          <h3 className="text-sm font-semibold text-white font-display">Provision New Savings Vault</h3>
          <form onSubmit={handleCreateVault} className="grid sm:grid-cols-3 gap-4 items-end">
            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Vault Name / Target Objective</label>
              <input 
                type="text"
                required
                placeholder="e.g. Zurich Ski Cabin"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Target Capitalization (USD)</label>
              <input 
                type="number"
                required
                placeholder="e.g. 5000"
                value={newTarget}
                onChange={(e) => setNewTarget(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-200 outline-none focus:border-blue-500"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Category Category</label>
              <select 
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-300 outline-none cursor-pointer"
              >
                <option value="Emergency">Emergency Safety</option>
                <option value="Techno">Quantum Tech & Dev</option>
                <option value="Travel">Leisure & Travel</option>
                <option value="Investment">Seed Allocation</option>
                <option value="Automobile">Transportation</option>
              </select>
            </div>

            <div className="sm:col-span-3 flex justify-end gap-3 pt-2">
              <button 
                type="button"
                onClick={() => setShowCreate(false)}
                className="px-4 py-2 bg-slate-950 hover:bg-slate-900 border border-slate-900 text-xs font-semibold rounded-xl text-slate-400"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-xs font-semibold rounded-xl text-white shadow-md shadow-blue-950"
              >
                Assemble Vault
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid of Active Vaults */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vaults.map((vault) => {
          const completionRatio = Math.min((vault.currentAmount / vault.targetAmount) * 100, 100);
          const isFundAllocationOpen = allocateOpen === vault.id;

          return (
            <div 
              key={vault.id}
              className="glass-panel p-5 rounded-2xl space-y-4 border border-slate-900 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-0.5">
                    <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider bg-slate-900 px-2 py-0.5 rounded border border-slate-850">
                      {vault.category}
                    </span>
                    <h4 className="text-sm font-semibold text-slate-200 pt-1 font-display">{vault.name}</h4>
                  </div>
                  
                  <div className="flex gap-1.5 items-center">
                    {vault.lockedUntil ? (
                      <span className="p-1 px-1.5 rounded bg-red-950/20 text-red-500 border border-red-900/10 text-[9px] font-mono flex items-center gap-1">
                        <Lock className="w-2.5 h-2.5" />
                        <span>LOCKED</span>
                      </span>
                    ) : (
                      <span className="p-1 px-1.5 rounded bg-green-950/20 text-green-500 border border-green-900/10 text-[9px] font-mono flex items-center gap-1">
                        <Unlock className="w-2.5 h-2.5" />
                        <span>FLEXIBLE</span>
                      </span>
                    )}

                    <button 
                      onClick={() => onDeleteVault(vault.id)}
                      className="text-slate-600 hover:text-red-400 p-1 rounded"
                      title="Delete Goal Vault"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Progress Indicators */}
                <div className="space-y-1.5 pt-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-slate-400">
                      Collected: <strong className="text-white">${vault.currentAmount.toLocaleString()}</strong>
                    </span>
                    <span className="text-slate-500">
                      Goal: ${vault.targetAmount.toLocaleString()}
                    </span>
                  </div>

                  {/* HTML Range representation */}
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-900">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${completionRatio}%` }}
                    />
                  </div>

                  <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                    <span>{completionRatio.toFixed(1)}% Capitolized</span>
                    {vault.lockedUntil && <span>Matures: {vault.lockedUntil}</span>}
                  </div>
                </div>
              </div>

              {/* Action buttons (Deposits / Withdrawals) */}
              <div className="pt-3 border-t border-slate-900/60 space-y-3">
                {!isFundAllocationOpen ? (
                  <div className="flex gap-2">
                    <button 
                      onClick={() => {
                        setAllocateOpen(vault.id);
                        setAllocDirectAdd(true);
                      }}
                      className="flex-1 py-2 bg-slate-900 hover:bg-slate-850 text-xs font-semibold rounded-xl text-slate-200 border border-slate-850 flex items-center justify-center gap-1"
                    >
                      <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Deposit Pool</span>
                    </button>
                    <button 
                      onClick={() => {
                        setAllocateOpen(vault.id);
                        setAllocDirectAdd(false);
                      }}
                      className="flex-1 py-2 bg-slate-900 hover:bg-slate-850 text-xs font-semibold rounded-xl text-slate-200 border border-slate-850 flex items-center justify-center gap-1"
                    >
                      <ArrowDownLeft className="w-3.5 h-3.5 text-amber-500" />
                      <span>Withdraw to Cash</span>
                    </button>
                  </div>
                ) : (
                  <div className="p-3 bg-slate-950 border border-slate-900/80 rounded-xl space-y-2 animate-fade-in">
                    <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest text-center">
                      Configure: {allocDirectAdd ? "Deposit into" : "Drawdown from"} Vault
                    </span>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <input 
                          type="number"
                          placeholder="Amount in USD..."
                          value={allocAmount}
                          onChange={(e) => setAllocAmount(e.target.value)}
                          className="w-full bg-slate-900 border border-slate-850 rounded-lg px-2.5 py-1.5 text-xs outline-none"
                        />
                        <span className="absolute right-2 top-2 text-[10px] font-mono text-slate-500">USD</span>
                      </div>
                      <button 
                        onClick={() => handleFundAdjustment(vault.id)}
                        className="px-3.5 bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white rounded-lg active:scale-95 transition-transform"
                      >
                        Confirm
                      </button>
                      <button 
                        onClick={() => setAllocateOpen(null)}
                        className="px-2 border border-slate-800 text-xs text-slate-400 hover:text-white rounded-lg"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
