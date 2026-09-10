import { useEffect, useState } from "react";
import { Landmark, Phone, ShieldCheck, ArrowLeft, ArrowRight, IdCard, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";

function maskMobile(m) {
  if (m.length < 10) return m;
  return `+91 ${m.slice(0, 2)}XXXXX${m.slice(7)}`;
}

function formatAadhaar(value) {
  const digits = value.replace(/\D/g, "").slice(0, 12);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

export default function CitizenLoginCard({ onClose }) {
  const { login } = useAuth();

  const [step, setStep] = useState("form");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [resendIn, setResendIn] = useState(30);
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    if (step !== "otp" || resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [step, resendIn]);

  const validMobile = /^\d{10}$/.test(mobile.trim());
  const validName = name.trim().length >= 2;
  const validAadhaar = /^\d{12}$/.test(aadhaar.replace(/\s/g, ""));

  const sendOtp = async () => {
    setError("");
    if (!validName) { setError("Please enter your full name."); return; }
    if (!validMobile) { setError("Please enter a valid 10-digit mobile number."); return; }
    if (!validAadhaar) { setError("Please enter your 12-digit Aadhaar number."); return; }
    setSending(true);
    try {
      const response = await fetch("http://localhost:5050/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          mobile: mobile.trim(),
          role: "citizen",
          aadhaar: aadhaar.replace(/\s/g, ""),
        }),
      });
      const data = await response.json();
      if (!response.ok) { setError(data.error || "Could not send code, please try again."); return; }
      setResendIn(30);
      setStep("otp");
    } catch (err) {
      console.error(err);
      setError("Could not reach the server. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  const verifyOtp = async () => {
    setError("");
    if (!/^\d{6}$/.test(otp.trim())) { setError("Please enter the 6-digit code sent to your mobile."); return; }
    setVerifying(true);
    try {
      const response = await fetch("http://localhost:5050/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile: mobile.trim(), otp: otp.trim() }),
      });
      const data = await response.json();
      if (!response.ok) { setError(data.error || "Incorrect code, please try again."); return; }
      login({ ...data.user, token: data.token, aadhaar: aadhaar.replace(/\s/g, "") });
      onClose();
    } catch (err) {
      console.error(err);
      setError("Could not reach the server. Please check your connection and try again.");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="w-[23rem] max-w-[92vw] bg-white border border-bhusetu-navy-100 rounded-2xl shadow-xl overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-bhusetu-navy-100 bg-bhusetu-navy-50">
        <div className="flex items-center gap-2">
          <Landmark size={16} className="text-bhusetu-navy-700" />
          <h2 className="text-base font-bold text-bhusetu-navy-900">Citizen Login</h2>
        </div>
        <button onClick={onClose} className="p-1 rounded-full text-slate-400 hover:text-bhusetu-navy-700 hover:bg-white transition-colors">
          <X size={16} />
        </button>
      </div>

      <div className="p-4">
        {step === "form" ? (
          <form
            className="space-y-4"
            onSubmit={(e) => { e.preventDefault(); sendOtp(); }}
          >
            <p className="text-sm text-slate-500">
              New here or returning — enter your details to log in or register.
            </p>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wide">Full Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ramesh Kumar"
                className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-base text-bhusetu-navy-900 placeholder-slate-400 focus:outline-none focus:border-bhusetu-blue-600 focus:ring-1 focus:ring-bhusetu-blue-500/30 transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-slate-600 uppercase tracking-wide">Mobile Number</label>
              <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-md px-3.5 py-2.5 focus-within:border-bhusetu-blue-600 focus-within:ring-1 focus-within:ring-bhusetu-blue-500/30 transition-colors">
                <Phone size={14} className="text-slate-400 flex-shrink-0" />
                <span className="text-base text-slate-500">+91</span>
                <input
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  placeholder="10-digit mobile number"
                  inputMode="numeric"
                  className="flex-1 bg-transparent text-base text-bhusetu-navy-900 placeholder-slate-400 focus:outline-none font-mono"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 uppercase tracking-wide">
                <IdCard size={12} /> Aadhaar Number
              </label>
              <input
                value={aadhaar}
                onChange={(e) => setAadhaar(formatAadhaar(e.target.value))}
                placeholder="XXXX XXXX XXXX"
                inputMode="numeric"
                className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-base text-bhusetu-navy-900 placeholder-slate-400 focus:outline-none focus:border-bhusetu-blue-600 focus:ring-1 focus:ring-bhusetu-blue-500/30 transition-colors font-mono tracking-wider"
              />
              <p className="text-xs text-slate-400">Demo only — never verified against real UIDAI records.</p>
            </div>

            {error && <p className="text-sm text-maroon-600">{error}</p>}

            <button
              type="submit"
              disabled={sending}
              className="w-full mt-1 flex items-center justify-center gap-2 px-4 py-3 bg-bhusetu-navy-900 hover:bg-bhusetu-navy-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-base rounded-full transition-all shadow-sm"
            >
              {sending ? "Sending…" : (
                <>
                  Send OTP
                  <span className="bg-white/20 rounded-full p-1 flex items-center justify-center">
                    <ArrowRight size={13} />
                  </span>
                </>
              )}
            </button>
          </form>
        ) : (
          <form
            className="space-y-4"
            onSubmit={(e) => { e.preventDefault(); verifyOtp(); }}
          >
            <button
              type="button"
              onClick={() => { setStep("form"); setOtp(""); setError(""); }}
              className="flex items-center gap-1 text-xs text-slate-500 hover:text-bhusetu-navy-800 transition-colors"
            >
              <ArrowLeft size={12} /> Change details
            </button>

            <p className="text-sm text-slate-600">
              Enter the 6-digit code sent to <span className="font-mono font-medium text-bhusetu-navy-800">{maskMobile(mobile)}</span>
            </p>

            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
              placeholder="6-digit code"
              inputMode="numeric"
              autoFocus
              className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-lg tracking-[0.5em] text-center text-bhusetu-navy-900 placeholder-slate-300 placeholder:tracking-normal placeholder:text-sm focus:outline-none focus:border-bhusetu-blue-600 focus:ring-1 focus:ring-bhusetu-blue-500/30 transition-colors font-mono"
            />

            {error && <p className="text-sm text-maroon-600">{error}</p>}

            <button
              type="submit"
              disabled={verifying}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-bhusetu-navy-900 hover:bg-bhusetu-navy-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-base rounded-full transition-all shadow-sm"
            >
              <ShieldCheck size={15} />
              {verifying ? "Verifying…" : "Verify & Log In"}
            </button>

            <p className="text-xs text-slate-400 text-center">
              {resendIn > 0 ? `You can request a new code in ${resendIn}s` : (
                <button type="button" onClick={sendOtp} className="text-bhusetu-blue-700 hover:underline">Resend code</button>
              )}
            </p>
          </form>
        )}
      </div>

      <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100">
        <p className="text-xs text-slate-400 text-center">
          Demo portal — no real SMS is sent. Enter any 6-digit code to continue.
        </p>
      </div>
    </div>
  );
}
