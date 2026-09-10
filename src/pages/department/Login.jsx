import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Phone, ShieldCheck, ArrowLeft, ArrowRight } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import bhusetuMark from "../../assets/bhusetu-mark.png";

function Seal() {
  return (
    <div className="relative w-14 h-14 flex-shrink-0 mx-auto">
      <div className="absolute inset-0 rounded-full seal-ring p-[2px]">
        <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
          <img src={bhusetuMark} alt="BhuSetu" className="w-[85%] h-[85%] object-contain" />
        </div>
      </div>
    </div>
  );
}

function maskMobile(m) {
  if (m.length < 10) return m;
  return `+91 ${m.slice(0, 2)}XXXXX${m.slice(7)}`;
}

export default function DepartmentLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState("form");
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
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

  const sendOtp = async () => {
    setError("");
    if (!validName) { setError("Please enter your full name."); return; }
    if (!validMobile) { setError("Please enter a valid 10-digit mobile number."); return; }
    setSending(true);
    try {
      const response = await fetch("http://localhost:5050/api/auth/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), mobile: mobile.trim(), role: "official" }),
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
      login({ ...data.user, token: data.token });
      navigate("/department/dashboard");
    } catch (err) {
      console.error(err);
      setError("Could not reach the server. Please check your connection and try again.");
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-navy-950 flex flex-col">
      <div className="h-[3px] w-full bg-gradient-to-r from-navy-800 via-gold-500 to-maroon-700" />
      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <Seal />
          <h1 className="text-2xl font-bold text-white text-center mt-4 font-heading">Department Portal</h1>
          <p className="text-sm text-navy-300 text-center mt-1 mb-7">
            Registrar &amp; Revenue Office Staff Login
          </p>

          <div className="bg-white border border-slate-100 rounded-2xl shadow-card overflow-hidden">
            <div className="p-6">
              {step === "form" ? (
                <form onSubmit={(e) => { e.preventDefault(); sendOtp(); }} className="space-y-4">
                  <p className="text-xs text-slate-500">
                    Restricted access. For authorized registrar and revenue office staff only.
                  </p>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide">Full Name</label>
                    <input
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Officer Name"
                      className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-sm text-navy-900 placeholder-slate-400 focus:outline-none focus:border-navy-600 focus:ring-1 focus:ring-navy-500/30 transition-colors"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-slate-600 uppercase tracking-wide">Mobile Number</label>
                    <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-md px-3.5 py-2.5 focus-within:border-navy-600 focus-within:ring-1 focus-within:ring-navy-500/30 transition-colors">
                      <Phone size={14} className="text-slate-400 flex-shrink-0" />
                      <span className="text-sm text-slate-500">+91</span>
                      <input
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        placeholder="10-digit mobile number"
                        inputMode="numeric"
                        className="flex-1 bg-transparent text-sm text-navy-900 placeholder-slate-400 focus:outline-none font-mono"
                      />
                    </div>
                  </div>

                  {error && <p className="text-xs text-maroon-600">{error}</p>}

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full mt-1 flex items-center justify-center gap-2 px-4 py-3 bg-navy-800 hover:bg-navy-900 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-full transition-all shadow-sm"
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
                <form onSubmit={(e) => { e.preventDefault(); verifyOtp(); }} className="space-y-4">
                  <button
                    type="button"
                    onClick={() => { setStep("form"); setOtp(""); setError(""); }}
                    className="flex items-center gap-1 text-xs text-slate-500 hover:text-navy-800 transition-colors"
                  >
                    <ArrowLeft size={12} /> Change details
                  </button>

                  <p className="text-sm text-slate-600">
                    Enter the 6-digit code sent to <span className="font-mono font-medium text-navy-800">{maskMobile(mobile)}</span>
                  </p>

                  <input
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    placeholder="6-digit code"
                    inputMode="numeric"
                    autoFocus
                    className="w-full bg-white border border-slate-300 rounded-md px-3.5 py-2.5 text-lg tracking-[0.5em] text-center text-navy-900 placeholder-slate-300 placeholder:tracking-normal placeholder:text-sm focus:outline-none focus:border-navy-600 focus:ring-1 focus:ring-navy-500/30 transition-colors font-mono"
                  />

                  {error && <p className="text-xs text-maroon-600">{error}</p>}

                  <button
                    type="submit"
                    disabled={verifying}
                    className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-navy-800 hover:bg-navy-900 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-full transition-all shadow-sm"
                  >
                    <ShieldCheck size={15} />
                    {verifying ? "Verifying…" : "Verify & Log In"}
                  </button>

                  <p className="text-[11px] text-slate-400 text-center">
                    {resendIn > 0 ? `You can request a new code in ${resendIn}s` : (
                      <button type="button" onClick={sendOtp} className="text-navy-700 hover:underline">Resend code</button>
                    )}
                  </p>
                </form>
              )}
            </div>
          </div>

          <p className="text-[11px] text-navy-400 text-center mt-6">
            Demo portal — no real SMS is sent. Enter any 6-digit code to continue.
          </p>
        </div>
      </div>
    </div>
  );
}
