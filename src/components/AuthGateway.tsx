import React, { useState } from "react";
import { 
  Shield, Lock, ArrowRight, CheckCircle2, Landmark, 
  Mail, Smartphone, ShieldCheck, Fingerprint, Eye, EyeOff
} from "lucide-react";

interface AuthGatewayProps {
  initialMode: "login" | "signup";
  onLoginSuccess: (name: string, email: string) => void;
  onBackToLanding: () => void;
}

export default function AuthGateway({ initialMode, onLoginSuccess, onBackToLanding }: AuthGatewayProps) {
  const [step, setStep] = useState<"form" | "otp" | "biometric">(initialMode === "login" ? "form" : "form");
  const [isLogin, setIsLogin] = useState(initialMode === "login");
  
  const [fullName, setFullName] = useState("Paul Nwosu");
  const [email, setEmail] = useState("nwosupaul3@gmail.com");
  const [phone, setPhone] = useState("+234 812 345 6789");
  const [pin, setPin] = useState("1204");
  const [showPin, setShowPin] = useState(false);
  const [accountType, setAccountType] = useState("Private Wealth");
  const [otpCode, setOtpCode] = useState("");
  const [verificationError, setVerificationError] = useState("");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() === "" || ( !isLogin && fullName.trim() === "")) {
      return;
    }
    // Advance to OTP step simulating live 2FA verification
    setStep("otp");
    setVerificationError("");
  };

  const handleOtpVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpCode === "123456" || otpCode.length >= 4) {
      setStep("biometric");
    } else {
      setVerificationError("Cloning error: Entering '123456' satisfies the simulated test gateway.");
    }
  };

  const skipBiometric = () => {
    onLoginSuccess(isLogin ? "Paul Nwosu" : fullName, email);
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-slate-100 flex items-center justify-center p-6 relative font-sans">
      {/* Background flare */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="w-full max-w-md relative z-10 space-y-6">
        {/* Brand Banner */}
        <div className="flex flex-col items-center gap-2 text-center cursor-pointer" onClick={onBackToLanding}>
          <div className="w-6 h-6 bg-[#00D1FF] rounded-sm flex items-center justify-center shrink-0">
            <div className="w-2 h-2 bg-[#05070A] rounded-xs" />
          </div>
          <div>
            <h2 className="font-display font-bold tracking-tighter text-lg text-white">
              BITACHON
            </h2>
            <p className="text-[9px] tracking-widest text-white/30 uppercase font-mono">
              The Future of Trusted Wealth
            </p>
          </div>
        </div>

        {/* Dynamic Panel Frame */}
        <div className="glass-panel rounded-2xl border border-slate-900 shadow-2xl p-6 sm:p-8 space-y-6">
          {step === "form" && (
            <div className="space-y-4">
              <div className="text-center space-y-1">
                <h3 className="text-lg font-semibold font-display text-white">
                  {isLogin ? "Sign In to Vault" : "Create Private Ledger"}
                </h3>
                <p className="text-xs text-slate-400">
                  {isLogin 
                    ? "Establish high-fidelity cryptographic connection" 
                    : "Register account under Bitachon private client charter"
                  }
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-4 pt-2">
                {!isLogin && (
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">Full Legal Name</label>
                    <input 
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Paul Nwosu"
                      className="w-full bg-slate-950/80 border border-slate-900 hover:border-slate-800 focus:border-blue-500 rounded-xl px-4 py-3 text-sm outline-none transition-colors"
                    />
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">Secure Email Address</label>
                  <div className="relative">
                    <input 
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nwosupaul3@gmail.com"
                      className="w-full bg-slate-950/80 border border-slate-900 hover:border-slate-800 focus:border-blue-500 rounded-xl pl-10 pr-4 py-3 text-sm outline-none transition-colors"
                    />
                    <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-600" />
                  </div>
                </div>

                {!isLogin && (
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">Phone Number Verification</label>
                    <div className="relative">
                      <input 
                        type="text"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234..."
                        className="w-full bg-slate-950/80 border border-slate-900 hover:border-slate-800 focus:border-blue-500 rounded-xl pl-10 pr-4 py-3 text-sm outline-none transition-colors"
                      />
                      <Smartphone className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-600" />
                    </div>
                  </div>
                )}

                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">Secure Access PIN</label>
                    <span className="text-[10px] text-slate-600 font-mono">4 Digits PIN</span>
                  </div>
                  <div className="relative">
                    <input 
                      type={showPin ? "text" : "password"}
                      required
                      maxLength={4}
                      value={pin}
                      placeholder="••••"
                      onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                      className="w-full bg-slate-950/80 border border-slate-900 hover:border-slate-800 focus:border-blue-500 letter-spacing-[0.25em] rounded-xl px-4 py-3 text-sm text-center font-mono outline-none transition-colors"
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPin(!showPin)}
                      className="absolute right-3.5 top-3.5 text-slate-600 hover:text-slate-400"
                    >
                      {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {!isLogin && (
                  <div className="space-y-1.5">
                    <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider">Account Charter Tier</label>
                    <select 
                      value={accountType}
                      onChange={(e) => setAccountType(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-900 rounded-xl px-4 py-3 text-sm text-slate-350 focus:border-blue-500 transition-colors cursor-pointer outline-none"
                    >
                      <option value="Private Wealth">Private Wealth Signature (USD, EUR, GBP, NGN)</option>
                      <option value="Startup Treasury">Startup Treasury Pool (Multi-Entity)</option>
                      <option value="Elite Developer">Developer / Sandbox Terminal</option>
                      <option value="Creator Portfolio">Creator / Global Remittance</option>
                    </select>
                  </div>
                )}

                <button 
                  type="submit"
                  className="w-full mt-2 py-3.5 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold text-sm transition-colors text-white shadow-lg shadow-blue-950/40 flex items-center justify-center gap-2 group active:scale-95 transition-all"
                >
                  <span>Connect Client Terminal</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </form>

              <div className="text-center pt-4 border-t border-slate-900/60">
                <button 
                  onClick={() => {
                    setIsLogin(!isLogin);
                    setStep("form");
                  }}
                  className="text-xs text-slate-400 hover:text-blue-400 transition-colors font-medium"
                >
                  {isLogin 
                    ? "New to Bitachon? Open Private Ledger" 
                    : "Already registered? Access secure Vault"
                  }
                </button>
              </div>
            </div>
          )}

          {step === "otp" && (
            <div className="space-y-5 animate-fade-in text-center">
              <div className="mx-auto w-12 h-12 rounded-xl bg-blue-950 border border-blue-900/40 flex items-center justify-center text-blue-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-semibold font-display text-white">Cryptographic 2FA Verification</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  We sent a simulated security passcode to {email < 18 ? email : email.slice(0,6) + "•••" + email.slice(-10)} for device verification.
                </p>
              </div>

              <form onSubmit={handleOtpVerify} className="space-y-4 pt-2">
                <div className="space-y-2">
                  <input 
                    type="text"
                    required
                    maxLength={6}
                    placeholder="123456"
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, ""))}
                    className="w-full bg-slate-950 border border-slate-900 hover:border-slate-800 focus:border-blue-500 text-center tracking-[0.4em] font-mono rounded-xl py-3 text-lg text-white font-bold outline-none outline-0 transition-colors"
                  />
                  <span className="block text-[10px] text-slate-500 font-mono uppercase">Enter password '123456' or any 4+ digit sequence</span>
                </div>

                {verificationError && (
                  <p className="text-xs text-red-400 font-mono bg-red-950/20 border border-red-900/20 p-2.5 rounded-lg">
                    {verificationError}
                  </p>
                )}

                <div className="flex gap-3">
                  <button 
                    type="button" 
                    onClick={() => setStep("form")}
                    className="flex-1 py-3 border border-slate-900 hover:bg-slate-900 text-xs font-semibold rounded-xl text-slate-400"
                  >
                    Back
                  </button>
                  <button 
                    type="submit" 
                    className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 text-xs font-semibold rounded-xl text-white shadow shadow-blue-900"
                  >
                    Verify Passcode
                  </button>
                </div>
              </form>
            </div>
          )}

          {step === "biometric" && (
            <div className="space-y-6 animate-fade-in text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-emerald-950/35 border border-emerald-900/30 flex items-center justify-center text-emerald-400 animate-pulse">
                <Fingerprint className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-base font-semibold font-display text-white">Associate Security Biometrics</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto">
                  Enroll your modern terminal's biometric sensor. This binds your device security credentials directly into the secure Bitachon ledger.
                </p>
              </div>

              <div className="bg-slate-950/80 border border-slate-900 rounded-xl p-4 text-xs font-mono space-y-2 text-left text-slate-500">
                <div className="flex justify-between">
                  <span>Hardware Key:</span>
                  <span className="text-slate-300">Biometric TouchID Auth2</span>
                </div>
                <div className="flex justify-between">
                  <span>SSL Fingerprint:</span>
                  <span className="text-slate-300">verified-envelope-0x419</span>
                </div>
                <div className="flex justify-between">
                  <span>Platform Status:</span>
                  <span className="text-emerald-400 font-bold font-mono">ENCRYPTION HIGH</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <button 
                  onClick={skipBiometric}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-emerald-600 hover:opacity-90 rounded-xl font-semibold text-xs text-white shadow-md active:scale-95 transition-all"
                >
                  Authorize via Fingerprint ID
                </button>
                <button 
                  type="button" 
                  onClick={skipBiometric}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-850 rounded-xl text-xs font-medium text-slate-400"
                >
                  Establish Connection via PIN Only
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Back navigation */}
        <button 
          onClick={onBackToLanding}
          className="w-full py-2 bg-transparent text-slate-500 hover:text-slate-300 transition-colors text-xs font-mono tracking-wider text-center"
        >
          ← EXIT CLIENT ROUTINE
        </button>
      </div>
    </div>
  );
}
