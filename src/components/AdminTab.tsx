import React, { useState } from "react";
import { 
  Users, ShieldAlert, CheckCircle2, XCircle, AlertTriangle, 
  Activity, RefreshCw, Terminal, Search, HelpCircle, Lock, Shield
} from "lucide-react";
import { KYCUser } from "../types";

interface AdminTabProps {
  kycUsers: KYCUser[];
  onApproveKYC: (userId: string) => void;
  onRejectKYC: (userId: string) => void;
  transactionsAudit: any[];
}

export default function AdminTab({
  kycUsers,
  onApproveKYC,
  onRejectKYC,
  transactionsAudit
}: AdminTabProps) {
  const [riskThreshold, setRiskThreshold] = useState(50);
  const [fraudDefenseActive, setFraudDefenseActive] = useState(true);
  const [sandboxSuspiciousToggle, setSandboxSuspiciousToggle] = useState(true);
  
  const [adminQuery, setAdminQuery] = useState("");

  const filteredKYC = kycUsers.filter(u => 
    u.fullName.toLowerCase().includes(adminQuery.toLowerCase()) || 
    u.email.toLowerCase().includes(adminQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold font-display text-white">Central Operations Control</h2>
        <p className="text-xs text-slate-400">Compliance audits, risk algorithms, and sovereign KYC processing</p>
      </div>

      {/* Grid of System indicators */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="glass-panel p-4 rounded-xl space-y-2 border border-slate-900">
          <div className="flex justify-between items-center text-slate-500 font-mono text-[10px]">
            <span>SOVEREIGN KYC AUDIT</span>
            <Users className="w-3.5 h-3.5 text-blue-500/50" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">
              {kycUsers.filter(u => u.status === "pending").length}
            </span>
            <span className="text-[10px] text-amber-500 font-mono uppercase bg-amber-950/25 px-1.5 py-0.25 rounded">PENDING</span>
          </div>
          <p className="text-[9px] text-slate-500 font-mono">Requires direct administrator signature.</p>
        </div>

        <div className="glass-panel p-4 rounded-xl space-y-2 border border-slate-900">
          <div className="flex justify-between items-center text-slate-500 font-mono text-[10px]">
            <span>FRAUD DEFENSE FIREWALL</span>
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500/50" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">ACTIVE</span>
            <span className="text-[10px] text-emerald-400 font-mono bg-emerald-950/30 px-1.5 py-0.25 rounded">SECURE</span>
          </div>
          <p className="text-[9px] text-slate-400 font-mono">Shielding Multi-currency transactions.</p>
        </div>

        <div className="glass-panel p-4 rounded-xl space-y-2 border border-slate-900">
          <div className="flex justify-between items-center text-slate-500 font-mono text-[10px]">
            <span>PLATFORM INTEGRITY VALUE</span>
            <Activity className="w-3.5 h-3.5 text-indigo-500/50" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">99.81%</span>
            <span className="text-[10px] text-slate-500 font-mono">NOMINAL</span>
          </div>
          <p className="text-[9px] text-slate-500 font-mono">End-to-end encrypted ledger active.</p>
        </div>

        <div className="glass-panel p-4 rounded-xl space-y-2 border border-slate-900">
          <div className="flex justify-between items-center text-slate-500 font-mono text-[10px]">
            <span>CYBER VULNERABILITY SCORE</span>
            <AlertTriangle className="w-3.5 h-3.5 text-red-500/50 animate-pulse" />
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-white">LOW</span>
            <span className="text-[10px] text-emerald-500 font-mono bg-emerald-950/30 px-1.5 py-0.25 rounded">OPTIMAL</span>
          </div>
          <p className="text-[9px] text-slate-500 font-mono">Threat defense AI operating cleanly.</p>
        </div>

      </div>

      {/* Main split: 1. Sovereignty KYC Board | 2. Firewalls controls & transaction logs */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* KYC Board Component */}
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-900 space-y-4">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <h3 className="text-sm font-semibold font-display text-white">
              Sovereign KYC verification Queue
            </h3>
            <div className="relative">
              <input 
                type="text"
                placeholder="Lookup applicant..."
                value={adminQuery}
                onChange={(e) => setAdminQuery(e.target.value)}
                className="bg-slate-950 border border-slate-900 text-[11px] rounded-xl pl-8 pr-4 py-2 outline-none text-slate-200"
              />
              <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-slate-600" />
            </div>
          </div>

          <div className="space-y-3 pt-1">
            {filteredKYC.map((user) => (
              <div 
                key={user.id}
                className="p-3 bg-slate-950 border border-slate-900 rounded-xl space-y-3 hover:border-slate-850 transition-colors"
              >
                <div className="flex justify-between items-start flex-wrap gap-2">
                  <div className="flex items-center gap-3">
                    <img 
                      src={user.selfieUrl} 
                      alt="" 
                      className="w-10 h-10 rounded-xl object-cover border border-slate-800"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-xs font-semibold text-slate-200">{user.fullName}</h4>
                      <p className="text-[10px] text-slate-500 font-mono">{user.email}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`text-[8px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                      user.status === "pending" ? "bg-amber-950/40 text-amber-500 border border-amber-900/10" :
                      user.status === "approved" ? "bg-green-950/40 text-green-400 border border-green-900/10" :
                      "bg-red-950/40 text-red-500 border border-red-900/10"
                    }`}>
                      {user.status}
                    </span>
                    <span className="block text-[10px] text-slate-600 font-mono pt-1">Submitted: {user.submittedAt.split("T")[0]}</span>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-2 text-[10px] font-mono bg-slate-1000 p-2 rounded-lg border border-slate-1000">
                  <div className="text-slate-500">
                    ID Document: <strong className="text-slate-350">{user.idDocument}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Risk Assessment index:</span>
                    <strong className={user.riskScore > 60 ? "text-red-400 animate-pulse" : user.riskScore > 30 ? "text-amber-500" : "text-emerald-400"}>
                      {user.riskScore}% risk
                    </strong>
                  </div>
                </div>

                {user.status === "pending" && (
                  <div className="flex justify-end gap-2 pt-1 border-t border-slate-900/50">
                    <button 
                      onClick={() => onRejectKYC(user.id)}
                      className="px-3 py-1 bg-red-950/30 hover:bg-red-950/10 text-red-400 hover:text-red-300 border border-red-900/30 text-[10px] font-semibold rounded-lg flex items-center gap-1 active:scale-95"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Deny Verification</span>
                    </button>
                    <button 
                      onClick={() => onApproveKYC(user.id)}
                      className="px-3 py-1 bg-green-950/50 hover:bg-green-900/30 text-green-400 hover:text-green-300 border border-green-900/30 text-[10px] font-semibold rounded-lg flex items-center gap-1 active:scale-95"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Approve KYC Certificate</span>
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Global Protection Controls */}
        <div className="lg:col-span-1 glass-panel p-5 rounded-2xl border border-slate-900 space-y-6">
          <div className="space-y-4">
            <h3 className="text-sm font-semibold font-display text-white">System Threat Defense</h3>
            
            <div className="p-3 bg-red-950/10 border border-red-900/10 rounded-xl space-y-3">
              <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest block font-bold">Threat Defense System</span>
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>Lock client outbound rails</span>
                <button 
                  onClick={() => setFraudDefenseActive(!fraudDefenseActive)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-bold ${
                    !fraudDefenseActive ? "bg-red-800 text-white" : "bg-slate-900 text-slate-400"
                  }`}
                >
                  {!fraudDefenseActive ? "LOCKOUT ACTIVE" : "NOMINAL"}
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">CYBER SUSCEPTIBILITY CONTROL</span>
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-mono text-slate-400">
                  <span>AML Scrutiny Threshold</span>
                  <span>{riskThreshold}% risk index</span>
                </div>
                <input 
                  type="range"
                  min="10"
                  max="90"
                  value={riskThreshold}
                  onChange={(e) => setRiskThreshold(parseInt(e.target.value))}
                  className="w-full accent-blue-500"
                />
                <span className="block text-[9px] text-slate-600 font-mono">Any client transaction exceeding threshold runs secondary KYC evaluation.</span>
              </div>
            </div>
          </div>

          {/* Secure Audit Trails */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-blue-500 animate-pulse" />
              <span>Operations ledger audit</span>
            </h4>
            
            <div className="bg-slate-950 rounded-xl p-3 border border-slate-900 font-mono text-[9px] text-slate-500 space-y-2 max-h-48 overflow-y-auto">
              <div>
                <span className="text-slate-400">[17:24:32]</span> TLS protocol connection verified on port 3000.
              </div>
              <div>
                <span className="text-slate-400">[17:25:12]</span> Core Ledger compiled successfully.
              </div>
              <div>
                <span className="text-emerald-500">[17:25:34]</span> Gemini security analytical system online.
              </div>
              {kycUsers.filter(u => u.status === "approved").map((user) => (
                <div key={user.id}>
                  <span className="text-blue-500">[Audit Logs]</span> Signed verification cert for: {user.fullName}.
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}

// Inline placeholder if react complains about missing element
function ShieldCheck({ className }: { className?: string }) {
  return <Shield className={className} />
}
