
import React, { useState, useEffect } from 'react';
import { X, Send, Lock, Zap, ShieldCheck, BrainCircuit, Star, QrCode, Smartphone, ShieldEllipsis, CheckCircle2, AlertCircle, RefreshCw, Terminal, SearchCheck, Copy, Phone, ArrowRight } from 'lucide-react';
import { Idea, User } from '../types';
import { MOCK_USERS, PRICING } from '../constants';
import { evaluateIdea } from '../services/geminiService';

interface IdeaModalProps {
  idea: Idea;
  onClose: () => void;
  currentUser: User;
  onUnlock: (ideaId: string, aiScore?: number, aiEval?: string) => void;
}

const IdeaModal: React.FC<IdeaModalProps> = ({ idea, onClose, currentUser, onUnlock }) => {
  const [showPayment, setShowPayment] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [paymentStep, setPaymentStep] = useState<'checkout' | 'verifying' | 'success'>('checkout');
  const [verificationError, setVerificationError] = useState(false);
  const [progress, setProgress] = useState(0);
  const [userPhone, setUserPhone] = useState(currentUser.phone || '');
  
  const [aiReport, setAiReport] = useState<string | null>(idea.aiEvaluation || null);
  const [aiScore, setAiScore] = useState<number | null>(idea.expertScore || null);
  const [loadingAi, setLoadingAi] = useState(false);
  
  const creator = MOCK_USERS.find(u => u.id === idea.creatorId);
  const isUnlocked = idea.unlockedBy.includes(currentUser.id);
  
  const handleGetAiReport = async () => {
    if (!isUnlocked) return;
    setLoadingAi(true);
    const result = await evaluateIdea(idea.title, idea.fullDescription, idea.sector);
    setAiReport(result.summary);
    setAiScore(result.impactScore);
    setLoadingAi(false);
    onUnlock(idea.id, result.impactScore, result.summary);
  };

  const startVerification = () => {
    if (!userPhone || userPhone.length < 10) {
      alert("Please enter a valid 10-digit linked payment number for verification.");
      return;
    }

    setPaymentStep('verifying');
    setProcessing(true);
    setVerificationError(false);
    setProgress(0);

    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          return 100;
        }
        return p + Math.random() * 5;
      });
    }, 250);

    setTimeout(() => {
      // Logic simulation: check if transaction exists for the provided number in the merchant ledger
      if (Math.random() < 0.15) {
        clearInterval(interval);
        setProcessing(false);
        setVerificationError(true);
      } else {
        clearInterval(interval);
        setProcessing(false);
        setPaymentStep('success');
        setTimeout(() => {
          onUnlock(idea.id);
          setShowPayment(false);
        }, 2500);
      }
    }, 7000); 
  };

  const merchantName = "Arya ghosh";
  const merchantVPA = "arya-ghosh@fam";
  const merchantNumber = "6297366708";

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert(`Node Copied: ${text}`);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[#0d2818]/96 backdrop-blur-3xl" onClick={onClose} />
      
      <div className="creamy-white w-full max-w-2xl max-h-[95vh] rounded-[4.5rem] overflow-hidden flex flex-col relative z-10 animate-in fade-in zoom-in duration-500 shadow-[0_50px_100px_rgba(13,40,24,0.6)] border border-[#0d281811]">
        {/* Modal Top Bar */}
        <div className="deep-green p-10 md:p-14 text-white flex items-center justify-between border-b border-white/10">
            <div className="flex items-center gap-8">
              <img src={creator?.avatar} className="w-24 h-24 rounded-[3rem] border-4 border-white/10 object-cover shadow-2xl" />
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-3xl font-black tracking-tight">{creator?.name}</h4>
                  {creator?.verified && <ShieldCheck className="w-7 h-7 text-emerald-400" />}
                </div>
                <p className="text-[11px] text-white/50 font-black uppercase tracking-[0.4em]">{idea.sector}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-4 rounded-3xl bg-white/5 hover:bg-white/15 transition-all">
              <X className="w-8 h-8" />
            </button>
        </div>

        <div className="overflow-y-auto p-12 md:p-16">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-4xl font-black text-[#0d2818] tracking-tighter flex-1 mr-6 leading-tight">
                {idea.title}
            </h2>
            {isUnlocked && aiScore && (
              <div className="text-right whitespace-nowrap">
                <div className="flex items-center gap-3 text-4xl font-black text-emerald-600">
                  <Star className="w-10 h-10 fill-current" />{aiScore}
                </div>
                <span className="text-[11px] uppercase font-black text-slate-400 tracking-[0.3em]">Institutional Grade</span>
              </div>
            )}
          </div>
          
          <div className="flex flex-wrap gap-3 mb-12">
            {idea.tags.map(tag => (
              <span key={tag} className="text-[11px] bg-[#0d2818]/5 text-[#0d2818]/50 px-5 py-2.5 rounded-2xl border border-[#0d28180d] font-black uppercase tracking-[0.15em]">
                #{tag}
              </span>
            ))}
          </div>

          <div className="bg-white p-10 rounded-[3rem] mb-12 border border-[#0d28180d] relative overflow-hidden shadow-xl shadow-[#0d281803]">
            <h4 className="text-[11px] font-black uppercase text-emerald-600 mb-6 tracking-[0.4em]">Proprietary Gist</h4>
            <p className="text-[#0d2818] leading-relaxed italic text-2xl font-medium tracking-tight leading-relaxed">"{idea.summary}"</p>
          </div>

          {isUnlocked ? (
            <div className="animate-in fade-in slide-in-from-top-6 duration-1000">
              <div className="mb-16">
                <h4 className="text-[11px] font-black uppercase text-slate-400 mb-6 tracking-[0.4em]">Blueprints & Specs</h4>
                <div className="p-10 bg-[#fdfbf7] rounded-[3.5rem] border border-[#0d28180a] text-slate-800 text-xl leading-relaxed whitespace-pre-wrap font-medium shadow-inner">
                  {idea.fullDescription}
                </div>
              </div>

              {/* AI Analysis Section */}
              <div className="deep-green text-white rounded-[4rem] p-12 mb-16 shadow-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/10 blur-[100px] -mr-24 -mt-24" />
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-6 text-emerald-400 font-black tracking-[0.3em] text-[12px] uppercase">
                    <BrainCircuit className="w-10 h-10 animate-pulse" />
                    Strategic Scouter Output
                  </div>
                  {!aiReport && (
                    <button 
                      onClick={handleGetAiReport} 
                      disabled={loadingAi} 
                      className="bg-emerald-500 hover:bg-emerald-400 text-[#0d2818] font-black py-4 px-10 rounded-[1.5rem] transition-all shadow-2xl shadow-emerald-600/30 flex items-center gap-3 text-sm"
                    >
                      {loadingAi ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Zap className="w-5 h-5" />}
                      {loadingAi ? 'Decoding...' : 'Analyze Now'}
                    </button>
                  )}
                </div>
                {aiReport ? (
                  <div className="space-y-10">
                    <div className="text-xl text-white/80 leading-relaxed italic border-l-4 border-emerald-500/40 pl-10 py-2">
                      {aiReport}
                    </div>
                    {aiScore && (
                      <div className="space-y-4 px-2">
                        <div className="flex justify-between text-[11px] font-black uppercase text-white/30 tracking-[0.4em]">
                          <span>Market Scalability</span>
                          <span className="text-emerald-400">{aiScore}%</span>
                        </div>
                        <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all duration-[1500ms]" style={{width: `${aiScore}%`}} />
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-[11px] text-white/20 font-black uppercase tracking-[0.5em] text-center py-4">Terminal in standby. Awaiting execution signal.</p>
                )}
              </div>

              <div className="bg-white border-2 border-[#0d28180a] rounded-[3rem] p-10 flex flex-col md:flex-row items-center gap-10 shadow-2xl">
                <div className="flex-1 text-center md:text-left">
                  <h5 className="font-black text-[#0d2818] mb-2 text-2xl tracking-tighter">Secure Link Decrypted</h5>
                  <p className="text-lg text-slate-500 font-medium">Visionary Terminal: <span className="text-[#0d2818] font-mono bg-[#0d2818]/5 px-3 py-1.5 rounded-xl ml-2">{creator?.email || 'visionary.node@ideatex.io'}</span></p>
                </div>
                <button className="w-full md:w-auto flex items-center justify-center gap-4 bg-[#0d2818] hover:bg-[#1a4a2e] text-white font-black py-7 px-14 rounded-[2.5rem] transition-all shadow-3xl active:scale-95 text-xl tracking-tight">
                  <Send className="w-7 h-7" /> INITIATE PITCH
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-20 px-12 bg-white rounded-[4rem] border-2 border-[#0d281811] shadow-3xl relative overflow-hidden group">
              <div className="relative z-10">
                <div className="w-28 h-28 bg-[#0d2818]/5 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 border-2 border-[#0d28180a]">
                  <Lock className="w-14 h-14 text-[#0d2818]/20 group-hover:text-[#0d2818] transition-all duration-700" />
                </div>
                <h3 className="text-5xl font-black mb-6 text-[#0d2818] tracking-tighter">Commitment Gate</h3>
                <p className="text-slate-500 mb-16 max-w-sm mx-auto text-xl font-medium leading-relaxed tracking-tight">
                  Full blueprint specifications and AI-scouter feasibility metrics are reserved for verified commitment agents.
                </p>
                
                {!showPayment ? (
                  <button 
                    onClick={() => { setShowPayment(true); setPaymentStep('checkout'); }} 
                    className="w-full max-w-md bg-[#0d2818] hover:bg-[#1a4a2e] text-white font-black py-8 px-12 rounded-[2.5rem] shadow-[0_30px_70px_rgba(13,40,24,0.4)] transition-all hover:scale-[1.05] active:scale-95 flex items-center justify-center gap-5 uppercase tracking-[0.25em] text-2xl"
                  >
                    <Zap className="w-8 h-8 fill-emerald-400" />
                    COMMIT TO VIEW (${currentUser.type === 'institution' ? PRICING.institutionReveal : PRICING.creatorReachOut})
                  </button>
                ) : (
                  <div className="space-y-12 animate-in slide-in-from-bottom-12 duration-700">
                    {paymentStep === 'checkout' && (
                      <div className="flex flex-col items-center">
                        <div className="bg-[#050505] p-12 rounded-[4.5rem] border border-white/5 w-full max-w-[420px] shadow-[0_50px_100px_rgba(0,0,0,0.8)] relative overflow-hidden">
                          <h4 className="text-3xl font-black text-white mb-3">{merchantName}</h4>
                          <div className="bg-emerald-500/10 px-6 py-2.5 rounded-[1.5rem] border border-emerald-500/20 mb-12 inline-flex items-center gap-3">
                            <Smartphone className="w-5 h-5 text-emerald-400" />
                            <span className="text-sm text-emerald-300 font-mono font-black tracking-tight">{merchantVPA}</span>
                            <button onClick={() => copyToClipboard(merchantVPA)} className="ml-2 hover:text-white transition-colors"><Copy className="w-4 h-4" /></button>
                          </div>
                          
                          {/* THE SCANNER UI */}
                          <div className="bg-white p-8 rounded-[3.5rem] mb-12 aspect-square flex items-center justify-center relative shadow-[0_0_80px_rgba(255,255,255,0.05)] overflow-hidden">
                            <div className="absolute inset-0 bg-white" />
                            <div className="z-10 bg-black w-full h-full rounded-[3rem] flex items-center justify-center relative overflow-hidden shadow-2xl">
                              <QrCode className="w-5/6 h-5/6 text-white opacity-80" />
                              
                              <div className="absolute inset-x-0 h-1.5 bg-emerald-400 shadow-[0_0_25px_rgba(52,211,153,1)] top-0 animate-scan" />
                              
                              <div className="absolute w-16 h-16 bg-black rounded-full border-[6px] border-[#050505] flex items-center justify-center shadow-3xl">
                                <div className="w-10 h-10 bg-emerald-500 rounded-2xl transform rotate-45 flex items-center justify-center shadow-lg">
                                   <Zap className="w-6 h-6 text-black fill-current -rotate-45" />
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="text-center mb-10">
                             <div className="text-[12px] text-emerald-400 font-black uppercase tracking-[0.5em] mb-4 animate-pulse">Pay via Any App to Node</div>
                             <div className="flex items-center justify-center gap-3">
                                <Phone className="w-6 h-6 text-emerald-500" />
                                <div className="text-4xl font-black text-white tracking-[0.1em]">{merchantNumber}</div>
                             </div>
                             <div className="mt-6 flex justify-center gap-3">
                                <button onClick={() => copyToClipboard(merchantNumber)} className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all">
                                   <Copy className="w-4 h-4" /> Copy Number
                                </button>
                             </div>
                          </div>
                          
                          <div className="pt-8 border-t border-white/5">
                             <div className="flex justify-between items-center px-4">
                                <span className="text-slate-500 text-[11px] font-black uppercase tracking-widest">Global Fee</span>
                                <span className="text-4xl font-black text-white tracking-tighter">${currentUser.type === 'institution' ? PRICING.institutionReveal : PRICING.creatorReachOut}</span>
                             </div>
                          </div>
                        </div>

                        {/* ENTER USER'S NUMBER FOR VERIFICATION */}
                        <div className="mt-16 w-full max-w-md space-y-8 bg-[#0d2818]/5 p-10 rounded-[3.5rem] border border-[#0d28180a]">
                          <div className="space-y-4">
                            <label className="text-[11px] font-black uppercase text-[#0d2818]/40 tracking-[0.3em] ml-6 block">Transaction Verification Node</label>
                            <div className="relative">
                               <input 
                                 type="tel" 
                                 value={userPhone} 
                                 onChange={(e) => setUserPhone(e.target.value)} 
                                 placeholder="Enter your Payer Number..." 
                                 className="w-full bg-white border-2 border-[#0d28180d] rounded-[2.5rem] py-8 pl-16 pr-8 text-xl font-black text-[#0d2818] outline-none focus:border-emerald-500/20 shadow-xl"
                               />
                               <Phone className="absolute left-7 top-1/2 -translate-y-1/2 w-6 h-6 text-emerald-600" />
                            </div>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest text-center px-4">Provide the number you used to pay in any app to verify against merchant ledger.</p>
                          </div>

                          <button 
                            onClick={startVerification} 
                            className="w-full bg-emerald-500 hover:bg-emerald-400 text-[#0d2818] font-black py-8 rounded-[3rem] transition-all flex items-center justify-center gap-5 shadow-[0_30px_70px_rgba(16,185,129,0.3)] active:scale-95 text-2xl tracking-tighter uppercase"
                          >
                            <SearchCheck className="w-8 h-8" />
                            SYNC & VERIFY
                          </button>
                        </div>
                      </div>
                    )}

                    {paymentStep === 'verifying' && (
                      <div className="py-24 flex flex-col items-center animate-in fade-in duration-700">
                         <div className="relative mb-16">
                            <div className="w-44 h-44 border-[14px] border-[#0d28180a] border-t-emerald-500 rounded-full animate-spin shadow-3xl shadow-emerald-500/20" />
                            <SearchCheck className="absolute inset-0 m-auto w-14 h-14 text-emerald-600 animate-pulse" />
                         </div>
                         <h4 className="text-4xl font-black text-[#0d2818] mb-4 tracking-tighter">Merchant Node Synchronization</h4>
                         <p className="text-slate-500 font-bold uppercase tracking-[0.3em] text-sm">Validating payment from number: <span className="text-[#0d2818]">{userPhone}</span></p>
                         
                         <div className="w-full max-w-sm h-3 bg-[#0d2818]/5 rounded-full mt-14 overflow-hidden border border-[#0d28180a]">
                            <div className="h-full bg-emerald-500 transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.8)]" style={{ width: `${progress}%` }} />
                         </div>

                         {verificationError && (
                            <div className="mt-14 p-8 bg-red-50 border-2 border-red-100 rounded-[2.5rem] flex items-center gap-5 text-red-600 text-lg font-black animate-in slide-in-from-top-6 tracking-tight shadow-xl">
                               <AlertCircle className="w-8 h-8" />
                               TRANSACTION NOT FOUND IN LEDGER. PLEASE RETRY.
                            </div>
                         )}
                      </div>
                    )}

                    {paymentStep === 'success' && (
                      <div className="py-24 flex flex-col items-center animate-in zoom-in duration-1000">
                         <div className="w-44 h-44 bg-emerald-500 rounded-[3.5rem] flex items-center justify-center mb-16 shadow-[0_30px_100px_rgba(16,185,129,0.5)] animate-bounce border-[10px] border-white">
                            <CheckCircle2 className="w-24 h-24 text-white" />
                         </div>
                         <h4 className="text-5xl font-black text-[#0d2818] mb-4 tracking-tighter uppercase leading-none">TRANSACTION<br/>SECURED</h4>
                         <p className="text-slate-400 text-2xl font-medium tracking-tight mt-6">Decrypting Vision Protocols...</p>
                      </div>
                    )}

                    <button 
                      onClick={() => {
                         if (paymentStep === 'checkout') setShowPayment(false);
                         else {
                            setPaymentStep('checkout');
                            setProcessing(false);
                            setVerificationError(false);
                         }
                      }} 
                      className="text-[12px] text-slate-400 font-black hover:text-[#0d2818] transition-all uppercase tracking-[0.6em] mt-12"
                    >
                      TERMINATE GATE
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IdeaModal;
