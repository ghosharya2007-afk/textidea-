
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { 
  Search, 
  Plus, 
  LayoutDashboard, 
  Bell, 
  User as UserIcon, 
  TrendingUp, 
  Sparkles,
  Zap,
  Filter,
  X,
  History,
  Settings as SettingsIcon,
  ShieldCheck,
  Briefcase,
  Target,
  Edit2,
  Save,
  Globe,
  Building,
  LogOut,
  Check,
  ChevronRight,
  Camera,
  Upload,
  Phone
} from 'lucide-react';
import { Idea, User, SectorType } from './types';
import { MOCK_IDEAS, MOCK_USERS, SECTORS } from './constants';
import IdeaCard from './components/IdeaCard';
import IdeaModal from './components/IdeaModal';

type SortType = 'Trending' | 'Top Rated' | 'Newest';
type TabType = 'dashboard' | 'trending' | 'notifications' | 'profile';

const App: React.FC = () => {
  // Persistence Layer
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const saved = localStorage.getItem('ideatex_user_v3');
    try {
      return saved ? JSON.parse(saved) : MOCK_USERS[2];
    } catch {
      return MOCK_USERS[2];
    }
  });

  const [ideas, setIdeas] = useState<Idea[]>(() => {
    const saved = localStorage.getItem('ideatex_ideas_v3');
    try {
      return saved ? JSON.parse(saved) : MOCK_IDEAS;
    } catch {
      return MOCK_IDEAS;
    }
  });

  useEffect(() => {
    localStorage.setItem('ideatex_user_v3', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('ideatex_ideas_v3', JSON.stringify(ideas));
  }, [ideas]);

  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [selectedSector, setSelectedSector] = useState<SectorType | 'All'>('All');
  const [selectedSort, setSelectedSort] = useState<SortType>('Trending');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewingIdea, setViewingIdea] = useState<Idea | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editUser, setEditUser] = useState<User>(currentUser);
  const [saveFeedback, setSaveFeedback] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditingProfile) {
      setEditUser({ ...currentUser });
    }
  }, [isEditingProfile, currentUser]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditUser({ ...editUser, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const [newIdea, setNewIdea] = useState({
    title: '',
    summary: '',
    fullDescription: '',
    sector: 'Technology' as SectorType,
    tags: [] as string[],
    targetUserId: ''
  });

  const filteredAndSortedIdeas = useMemo(() => {
    let result = ideas.filter(idea => {
      if (idea.targetUserId && idea.targetUserId !== currentUser.id && idea.creatorId !== currentUser.id) {
        return false;
      }
      const matchesSector = selectedSector === 'All' || idea.sector === selectedSector;
      const matchesSearch = idea.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          idea.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          idea.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesSector && matchesSearch;
    });

    if (selectedSort === 'Top Rated') {
      result.sort((a, b) => (b.expertScore || 0) - (a.expertScore || 0));
    } else if (selectedSort === 'Newest') {
      result.sort((a, b) => b.timestamp - a.timestamp);
    } else {
      result.sort((a, b) => {
        const aVal = a.upvotes + ((a.expertScore || 0) * 10);
        const bVal = b.upvotes + ((b.expertScore || 0) * 10);
        return bVal - aVal;
      });
    }

    return result;
  }, [ideas, selectedSector, searchQuery, selectedSort, currentUser.id]);

  const handleUnlock = (ideaId: string, aiScore?: number, aiEval?: string) => {
    const updatedIdeas = ideas.map(idea => {
      if (idea.id === ideaId) {
        return { 
          ...idea, 
          unlockedBy: [...new Set([...idea.unlockedBy, currentUser.id])],
          expertScore: aiScore ?? idea.expertScore,
          aiEvaluation: aiEval ?? idea.aiEvaluation
        };
      }
      return idea;
    });
    setIdeas(updatedIdeas);
    
    if (viewingIdea?.id === ideaId) {
      setViewingIdea(prev => prev ? { 
        ...prev, 
        unlockedBy: [...new Set([...prev.unlockedBy, currentUser.id])],
        expertScore: aiScore ?? prev.expertScore,
        aiEvaluation: aiEval ?? prev.aiEvaluation
      } : null);
    }
  };

  const handleCreateIdea = () => {
    if (!newIdea.title || !newIdea.summary || !newIdea.fullDescription) return;
    const idea: Idea = {
      id: `i${Date.now()}`,
      creatorId: currentUser.id,
      title: newIdea.title,
      summary: newIdea.summary,
      fullDescription: newIdea.fullDescription,
      sector: newIdea.sector,
      tags: newIdea.tags,
      upvotes: 0,
      timestamp: Date.now(),
      unlockedBy: [],
      targetUserId: newIdea.targetUserId || undefined
    };
    setIdeas([idea, ...ideas]);
    setIsCreating(false);
    setNewIdea({ title: '', summary: '', fullDescription: '', sector: 'Technology', tags: [], targetUserId: '' });
    setActiveTab('dashboard');
  };

  const saveProfile = () => {
    setCurrentUser({ ...editUser });
    setSaveFeedback(true);
    setTimeout(() => {
      setSaveFeedback(false);
      setIsEditingProfile(false);
    }, 1200);
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'notifications':
        return (
          <div className="space-y-6 max-w-3xl mx-auto py-12 px-6">
            <h2 className="text-4xl font-black text-[#0d2818] mb-12">Activity <span className="text-emerald-600 italic">Feed</span></h2>
            <div className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-[#0d281805] flex items-center gap-6 border border-[#0d281811]">
              <div className="w-14 h-14 rounded-2xl bg-[#0d2818] flex items-center justify-center text-white"><Zap className="w-7 h-7" /></div>
              <div>
                <p className="font-bold text-lg text-[#0d2818]">Institutional Unlock</p>
                <p className="text-slate-500 font-medium">A top-tier lab has unlocked your Vision blueprint.</p>
              </div>
              <span className="ml-auto text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg">2H AGO</span>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="max-w-4xl mx-auto py-12 px-6">
            <div className="bg-white rounded-[3.5rem] p-12 shadow-2xl shadow-[#0d281808] relative overflow-hidden border border-[#0d28180a]">
              {!isEditingProfile ? (
                <div className="flex flex-col md:flex-row gap-12 items-center text-center md:text-left">
                  <div className="relative group">
                    <img src={currentUser.avatar} className="w-56 h-56 rounded-[3.5rem] object-cover shadow-2xl border-8 border-[#fdfbf7]" />
                    {currentUser.verified && <div className="absolute -bottom-2 -right-2 bg-[#0d2818] text-white p-4 rounded-3xl shadow-2xl"><ShieldCheck className="w-7 h-7" /></div>}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
                      <h2 className="text-5xl font-black text-[#0d2818] tracking-tight">{currentUser.name}</h2>
                      <span className="bg-emerald-50 text-emerald-700 px-5 py-2 rounded-2xl text-[10px] font-black uppercase tracking-widest border border-emerald-100">{currentUser.affiliation}</span>
                    </div>
                    <p className="text-xl text-slate-600 leading-relaxed mb-6 max-w-xl font-medium">{currentUser.bio || "Visionary mindset. Future-focused innovation agent."}</p>
                    {currentUser.phone && (
                      <div className="flex items-center gap-2 text-slate-400 font-black text-[11px] uppercase tracking-widest mb-10">
                        <Phone className="w-4 h-4 text-emerald-600" /> Linked: {currentUser.phone}
                      </div>
                    )}
                    <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                      <button onClick={() => setIsEditingProfile(true)} className="bg-[#0d2818] hover:bg-[#1a4a2e] text-white px-10 py-5 rounded-[2rem] font-black flex items-center gap-3 transition-all shadow-xl shadow-[#0d281833] active:scale-95 text-lg">
                        <Edit2 className="w-5 h-5" /> Edit Profile
                      </button>
                      <button onClick={() => { if(confirm("This will wipe all local data. Continue?")) { localStorage.clear(); window.location.reload(); } }} className="bg-red-50 text-red-600 px-10 py-5 rounded-[2rem] font-black transition-all hover:bg-red-100 flex items-center gap-3 text-lg">
                         <LogOut className="w-5 h-5" /> Reset Node
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-10 animate-in fade-in duration-500">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-4xl font-black text-[#0d2818]">Update Identity</h3>
                    <button onClick={() => setIsEditingProfile(false)} className="p-3 bg-slate-100 rounded-2xl text-slate-400 hover:text-red-500 transition-colors"><X className="w-8 h-8" /></button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    {/* Avatar Upload */}
                    <div className="space-y-4">
                      <label className="text-[11px] font-black uppercase text-slate-400 tracking-[0.25em] ml-4 block">Profile Photo</label>
                      <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="relative w-56 h-56 rounded-[3rem] overflow-hidden cursor-pointer group shadow-2xl border-4 border-[#fdfbf7] mx-auto md:mx-0"
                      >
                        <img src={editUser.avatar} className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white text-center p-4">
                           <Upload className="w-8 h-8 mb-2" />
                           <span className="text-[10px] font-black uppercase tracking-widest leading-tight">Pick from Gallery</span>
                        </div>
                        <input 
                          type="file" 
                          ref={fileInputRef} 
                          onChange={handleImageUpload} 
                          accept="image/*" 
                          className="hidden" 
                        />
                      </div>
                      <p className="text-[10px] text-center md:text-left text-slate-400 font-bold uppercase tracking-widest">Click photo to change</p>
                    </div>

                    <div className="space-y-8">
                      <div className="space-y-2">
                        <label className="text-[11px] font-black uppercase text-slate-400 tracking-[0.25em] ml-4">Full Name</label>
                        <input type="text" value={editUser.name} onChange={e => setEditUser({...editUser, name: e.target.value})} className="w-full bg-[#fdfbf7] border-2 border-[#0d281811] p-6 rounded-3xl focus:border-emerald-500 outline-none text-xl font-black text-[#0d2818]" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[11px] font-black uppercase text-slate-400 tracking-[0.25em] ml-4">Affiliation</label>
                        <input type="text" value={editUser.affiliation} onChange={e => setEditUser({...editUser, affiliation: e.target.value})} className="w-full bg-[#fdfbf7] border-2 border-[#0d281811] p-6 rounded-3xl focus:border-emerald-500 outline-none text-xl font-black text-[#0d2818]" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[11px] font-black uppercase text-slate-400 tracking-[0.25em] ml-4">Payer Phone Number</label>
                        <input 
                          type="tel" 
                          value={editUser.phone || ''} 
                          onChange={e => setEditUser({...editUser, phone: e.target.value})} 
                          className="w-full bg-[#fdfbf7] border-2 border-[#0d281811] p-6 rounded-3xl focus:border-emerald-500 outline-none text-xl font-black text-[#0d2818]" 
                          placeholder="Your linked payment number"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-black uppercase text-slate-400 tracking-[0.25em] ml-4">Mission Statement</label>
                    <textarea value={editUser.bio} onChange={e => setEditUser({...editUser, bio: e.target.value})} rows={4} className="w-full bg-[#fdfbf7] border-2 border-[#0d281811] p-6 rounded-3xl focus:border-emerald-500 outline-none font-medium text-slate-600 leading-relaxed text-lg" placeholder="Describe your innovative vision..." />
                  </div>

                  <div className="flex gap-6 pt-6">
                    <button 
                      onClick={saveProfile} 
                      disabled={saveFeedback}
                      className={`flex-1 py-6 rounded-[2rem] font-black text-white transition-all shadow-2xl flex items-center justify-center gap-4 text-xl tracking-tighter ${saveFeedback ? 'bg-emerald-600' : 'bg-[#0d2818] hover:bg-[#1a4a2e]'}`}
                    >
                      {saveFeedback ? <><Check className="w-7 h-7" /> PROFILE SAVED</> : <><Save className="w-7 h-7" /> COMMIT CHANGES</>}
                    </button>
                    <button onClick={() => setIsEditingProfile(false)} className="px-12 py-6 rounded-[2rem] font-black text-slate-400 bg-slate-100 hover:bg-slate-200 transition-all text-xl">CANCEL</button>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-16 border-t border-[#0d28180d]">
                 <div className="text-center group">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 group-hover:text-emerald-500 transition-colors">Impact Rank</p>
                    <p className="text-4xl font-black text-[#0d2818]">98.4</p>
                 </div>
                 <div className="text-center group">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 group-hover:text-emerald-500 transition-colors">Visions</p>
                    <p className="text-4xl font-black text-[#0d2818]">{ideas.filter(i => i.creatorId === currentUser.id).length}</p>
                 </div>
                 <div className="text-center group">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 group-hover:text-emerald-500 transition-colors">Unlocks</p>
                    <p className="text-4xl font-black text-[#0d2818]">42</p>
                 </div>
                 <div className="text-center group">
                    <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 group-hover:text-emerald-500 transition-colors">Network</p>
                    <p className="text-4xl font-black text-[#0d2818]">1.2k</p>
                 </div>
              </div>
            </div>
          </div>
        );
      case 'trending':
        return (
          <div className="max-w-7xl mx-auto py-12 px-6">
             <div className="mb-20">
              <h2 className="text-6xl font-black text-[#0d2818] mb-6 tracking-tighter">Market <span className="text-emerald-600 italic">Heatmap</span></h2>
              <p className="text-2xl text-slate-500 font-medium max-w-2xl leading-relaxed">Visualizing global interest across emerging sectors in real-time.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
               {filteredAndSortedIdeas.map(idea => (
                  <IdeaCard key={idea.id} idea={idea} currentUser={currentUser} onClick={setViewingIdea} />
                ))}
            </div>
          </div>
        );
      default:
        return (
          <div className="max-w-7xl mx-auto py-12 px-6">
            <div className="mb-20">
              <h1 className="text-6xl md:text-8xl font-black text-[#0d2818] leading-[1] tracking-tighter mb-8">
                Exchange <span className="text-[#0d2818]/30">Intelligence.</span><br />
                Fund the <span className="italic text-emerald-600">Future.</span>
              </h1>
              <p className="text-2xl text-slate-500 max-w-3xl font-medium leading-relaxed">The premier terminal connecting visionaries with institutional capital and strategic advisors.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8 mb-16">
              <div className="relative flex-1 group">
                <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-600 transition-colors w-6 h-6" />
                <input 
                  type="text" 
                  placeholder="Scan global innovation archives..."
                  className="w-full bg-white border-2 border-[#0d28180a] rounded-[2.5rem] py-8 pl-20 pr-10 shadow-xl shadow-[#0d281805] focus:outline-none focus:border-emerald-600/20 focus:ring-8 focus:ring-emerald-600/5 transition-all text-xl font-bold text-[#0d2818]"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex gap-4 overflow-x-auto no-scrollbar">
                {(['Trending', 'Top Rated', 'Newest'] as SortType[]).map(sort => (
                  <button 
                    key={sort}
                    onClick={() => setSelectedSort(sort)}
                    className={`px-10 py-8 rounded-[2.5rem] text-[11px] font-black uppercase tracking-[0.3em] transition-all whitespace-nowrap shadow-xl ${selectedSort === sort ? 'bg-[#0d2818] text-white' : 'bg-white text-slate-400 border-2 border-[#0d281808] hover:border-[#0d28181a]'}`}
                  >
                    {sort}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex overflow-x-auto gap-4 mb-20 pb-4 no-scrollbar">
              <button onClick={() => setSelectedSector('All')} className={`px-12 py-6 rounded-[2rem] font-black whitespace-nowrap transition-all uppercase tracking-[0.2em] text-[11px] shadow-lg ${selectedSector === 'All' ? 'bg-[#0d2818] text-white' : 'bg-white text-slate-400 border-2 border-[#0d281808] hover:border-[#0d28181a]'}`}>All Sectors</button>
              {SECTORS.map(s => (
                <button key={s.id} onClick={() => setSelectedSector(s.id)} className={`flex items-center gap-3 px-12 py-6 rounded-[2rem] font-black text-[11px] uppercase tracking-[0.2em] whitespace-nowrap transition-all shadow-lg ${selectedSector === s.id ? 'bg-[#0d2818] text-white' : 'bg-white text-slate-400 border-2 border-[#0d281808] hover:border-[#0d28181a]'}`}>
                  {s.icon}{s.id}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {filteredAndSortedIdeas.length > 0 ? (
                filteredAndSortedIdeas.map(idea => (
                  <IdeaCard key={idea.id} idea={idea} currentUser={currentUser} onClick={setViewingIdea} />
                ))
              ) : (
                <div className="col-span-full py-40 text-center bg-white rounded-[5rem] border-4 border-dashed border-[#0d281808]">
                  <Sparkles className="w-24 h-24 text-[#0d28180a] mx-auto mb-8" />
                  <p className="text-[#0d281822] text-3xl font-black tracking-tight">System archive empty. Publish a new vision.</p>
                </div>
              )}
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen creamy-white relative">
      {/* Top Bar - DEEP GREEN */}
      <header className="deep-green text-white sticky top-0 z-50 shadow-2xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-7 flex items-center justify-between">
          <button onClick={() => setActiveTab('dashboard')} className="flex items-center gap-4 hover:scale-105 transition-transform">
            <div className="w-14 h-14 bg-white text-[#0d2818] rounded-[1.5rem] flex items-center justify-center shadow-2xl"><Sparkles className="w-8 h-8 fill-current" /></div>
            <span className="text-3xl font-black tracking-tighter uppercase">Ideate<span className="text-emerald-400">X</span></span>
          </button>
          
          <nav className="hidden lg:flex items-center gap-12">
            <button onClick={() => setActiveTab('dashboard')} className={`text-[11px] font-black uppercase tracking-[0.3em] transition-all relative group ${activeTab === 'dashboard' ? 'text-emerald-400' : 'text-white/40 hover:text-white'}`}>
              Terminal
              {activeTab === 'dashboard' && <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-emerald-400 rounded-full" />}
            </button>
            <button onClick={() => setActiveTab('trending')} className={`text-[11px] font-black uppercase tracking-[0.3em] transition-all relative group ${activeTab === 'trending' ? 'text-emerald-400' : 'text-white/40 hover:text-white'}`}>
              Market Insights
              {activeTab === 'trending' && <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-emerald-400 rounded-full" />}
            </button>
            <button onClick={() => setActiveTab('notifications')} className={`text-[11px] font-black uppercase tracking-[0.3em] transition-all relative group ${activeTab === 'notifications' ? 'text-emerald-400' : 'text-white/40 hover:text-white'}`}>
              Activity Logs
              {activeTab === 'notifications' && <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-emerald-400 rounded-full" />}
            </button>
          </nav>

          <div className="flex items-center gap-6">
            <button onClick={() => setActiveTab('profile')} className="group flex items-center gap-4 bg-white/5 hover:bg-white/10 px-6 py-3 rounded-[1.5rem] transition-all border border-white/10">
              <span className="hidden sm:block text-[11px] font-black uppercase tracking-widest">{currentUser.name.split(' ')[0]}</span>
              <img src={currentUser.avatar} className="w-12 h-12 rounded-2xl object-cover border-2 border-white/10 group-hover:border-emerald-400 transition-colors" />
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 pb-40">
        {renderContent()}
      </main>

      {/* Floating Action Bar */}
      <div className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 flex items-center gap-6 bg-[#0d2818] p-4 rounded-[3rem] shadow-[0_35px_80px_rgba(13,40,24,0.5)] border-2 border-white/5">
        <button onClick={() => setActiveTab('dashboard')} className={`p-6 rounded-[2rem] transition-all ${activeTab === 'dashboard' ? 'bg-white text-[#0d2818]' : 'text-white/40 hover:text-white'}`}><LayoutDashboard className="w-7 h-7" /></button>
        <button onClick={() => setIsCreating(true)} className="w-24 h-24 bg-emerald-500 hover:bg-emerald-400 rounded-[2rem] flex items-center justify-center shadow-3xl transition-all hover:scale-110 active:scale-95 group border-4 border-[#0d2818]">
          <Plus className="w-12 h-12 text-white group-hover:rotate-90 transition-transform" />
        </button>
        <button onClick={() => setActiveTab('profile')} className={`p-6 rounded-[2rem] transition-all ${activeTab === 'profile' ? 'bg-white text-[#0d2818]' : 'text-white/40 hover:text-white'}`}><UserIcon className="w-7 h-7" /></button>
      </div>

      {viewingIdea && <IdeaModal idea={viewingIdea} currentUser={currentUser} onClose={() => setViewingIdea(null)} onUnlock={handleUnlock} />}

      {isCreating && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#0d2818f8] backdrop-blur-[50px]" onClick={() => setIsCreating(false)} />
          <div className="creamy-white w-full max-w-3xl p-8 md:p-16 rounded-[5rem] relative z-10 animate-in slide-in-from-bottom-20 duration-700 overflow-y-auto max-h-[92vh] border-2 border-[#0d281811] shadow-3xl">
            <div className="flex items-center justify-between mb-16">
               <h2 className="text-5xl font-black text-[#0d2818] tracking-tighter">PITCH <span className="text-emerald-600 italic">VISION</span></h2>
               <button onClick={() => setIsCreating(false)} className="p-5 bg-[#0d2818]/5 rounded-3xl text-[#0d2818]/20 hover:text-red-500 transition-colors"><X className="w-8 h-8" /></button>
            </div>
            
            <div className="space-y-10">
              <div className="space-y-4">
                <label className="text-[12px] font-black uppercase tracking-[0.3em] text-slate-400 ml-6 block">Vision Title</label>
                <input type="text" value={newIdea.title} onChange={(e) => setNewIdea({...newIdea, title: e.target.value})} placeholder="Give it a bold identity..." className="w-full bg-white border-2 border-[#0d28180a] rounded-[2.5rem] p-8 focus:border-emerald-500 outline-none text-[#0d2818] text-2xl font-black shadow-inner" />
              </div>

              <div className="space-y-4">
                <label className="text-[12px] font-black uppercase tracking-[0.3em] text-slate-400 ml-6 block">The Hook (Global Summary)</label>
                <textarea rows={2} value={newIdea.summary} onChange={(e) => setNewIdea({...newIdea, summary: e.target.value})} placeholder="What is the one-sentence game-changer?" className="w-full bg-white border-2 border-[#0d28180a] rounded-[2.5rem] p-8 focus:border-emerald-500 outline-none font-medium text-[#0d2818] text-lg shadow-inner" />
              </div>

              <div className="space-y-4">
                <label className="text-[12px] font-black uppercase tracking-[0.3em] text-slate-400 ml-6 block">Blueprint Specifications (Paywalled)</label>
                <textarea rows={5} value={newIdea.fullDescription} onChange={(e) => setNewIdea({...newIdea, fullDescription: e.target.value})} placeholder="Enter technical blueprints, data metrics, and proprietary logic..." className="w-full bg-white border-2 border-[#0d28180a] rounded-[2.5rem] p-8 focus:border-emerald-500 outline-none font-medium text-slate-600 text-lg shadow-inner" />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <label className="text-[12px] font-black uppercase tracking-[0.3em] text-slate-400 ml-6 block">Exclusive Destination</label>
                  <select value={newIdea.targetUserId} onChange={(e) => setNewIdea({...newIdea, targetUserId: e.target.value})} className="w-full bg-white border-2 border-[#0d28180a] rounded-[2.5rem] p-8 focus:border-emerald-500 text-[#0d2818] font-black outline-none appearance-none cursor-pointer shadow-inner">
                    <option value="">Public Exchange</option>
                    <optgroup label="Direct Targets">
                        <option value="u3">Elon Musk (SpaceX)</option>
                        <option value="u4">Mark Zuckerberg (Meta)</option>
                        <option value="u2">MIT Innovation Lab</option>
                        <option value="u_nasa">NASA JPL</option>
                    </optgroup>
                  </select>
                </div>
                <div className="space-y-4">
                  <label className="text-[12px] font-black uppercase tracking-[0.3em] text-slate-400 ml-6 block">Innovation Sector</label>
                  <select value={newIdea.sector} onChange={(e) => setNewIdea({...newIdea, sector: e.target.value as SectorType})} className="w-full bg-white border-2 border-[#0d28180a] rounded-[2.5rem] p-8 focus:border-emerald-500 text-[#0d2818] font-black outline-none appearance-none cursor-pointer shadow-inner">
                    {SECTORS.map(s => <option key={s.id} value={s.id}>{s.id}</option>)}
                  </select>
                </div>
              </div>

              <button onClick={handleCreateIdea} className="w-full bg-[#0d2818] hover:bg-[#1a4a2e] text-white font-black py-8 rounded-[3rem] transition-all flex items-center justify-center gap-5 shadow-3xl text-2xl uppercase tracking-[0.3em] mt-8">
                <Zap className="w-8 h-8 fill-emerald-400" /> DEPLOY TO EXCHANGE
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
