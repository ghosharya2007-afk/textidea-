
import React from 'react';
import { ArrowBigUp, MessageSquare, ShieldCheck, Zap, Star, Target, ChevronRight } from 'lucide-react';
import { Idea, User } from '../types';
import { SECTORS, MOCK_USERS } from '../constants';

interface IdeaCardProps {
  idea: Idea;
  onClick: (idea: Idea) => void;
  currentUser: User;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea, onClick, currentUser }) => {
  const creator = MOCK_USERS.find(u => u.id === idea.creatorId);
  const target = MOCK_USERS.find(u => u.id === idea.targetUserId);
  const sectorInfo = SECTORS.find(s => s.id === idea.sector);

  const scoreColor = idea.expertScore 
    ? idea.expertScore > 85 ? 'text-emerald-600' : idea.expertScore > 70 ? 'text-amber-600' : 'text-slate-500'
    : 'text-slate-300';

  return (
    <div 
      onClick={() => onClick(idea)}
      className="bg-white p-8 rounded-[3rem] cursor-pointer hover:scale-[1.02] active:scale-100 transition-all group relative overflow-hidden flex flex-col min-h-[400px] border border-[#0d28180a] shadow-[0_20px_40px_rgba(13,40,24,0.03)] hover:shadow-[0_40px_80px_rgba(13,40,24,0.08)]"
    >
      <div className={`absolute top-0 right-0 w-32 h-32 opacity-[0.03] rounded-full blur-[60px] -mr-12 -mt-12 ${sectorInfo?.color}`} />
      
      <div className="flex items-start justify-between mb-8">
        <div className="flex items-center gap-4">
          <img 
            src={creator?.avatar} 
            alt={creator?.name} 
            className="w-12 h-12 rounded-2xl object-cover border-2 border-slate-50 shadow-lg" 
          />
          <div>
            <div className="flex items-center gap-1">
              <h4 className="font-bold text-[#0d2818] text-sm">{creator?.name}</h4>
              {creator?.verified && <ShieldCheck className="w-3.5 h-3.5 text-blue-500" />}
            </div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
              {new Date(idea.timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
            </span>
          </div>
        </div>
        
        {idea.expertScore && (
          <div className="flex flex-col items-end">
            <div className={`flex items-center gap-1.5 font-black text-2xl ${scoreColor}`}>
              <Star className="w-5 h-5 fill-current" />
              {idea.expertScore}
            </div>
          </div>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        <div className={`inline-flex items-center gap-2 text-[10px] font-black tracking-widest uppercase bg-[#0d2818]/5 text-[#0d2818] border border-[#0d28180d] px-4 py-1.5 rounded-xl`}>
          {idea.sector}
        </div>
        {target && (
          <div className="inline-flex items-center gap-2 text-[10px] font-black tracking-widest uppercase bg-emerald-50 text-emerald-700 border border-emerald-100 px-4 py-1.5 rounded-xl">
            <Target className="w-3.5 h-3.5" />
            Exclusive
          </div>
        )}
      </div>

      <h3 className="text-2xl font-black mb-4 text-[#0d2818] group-hover:text-emerald-700 transition-colors leading-[1.2] tracking-tight">
        {idea.title}
      </h3>
      
      <p className="text-slate-500 text-base mb-8 leading-relaxed line-clamp-3 font-medium">
        {idea.summary}
      </p>

      <div className="flex flex-wrap gap-2 mb-8 mt-auto">
        {idea.tags.map(tag => (
          <span key={tag} className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-[#0d28180a] pt-6">
        <div className="flex items-center gap-2 text-emerald-600">
          <ArrowBigUp className="w-6 h-6" />
          <span className="text-lg font-black">{idea.upvotes}</span>
        </div>
        
        {idea.unlockedBy.includes(currentUser.id) ? (
          <div className="flex items-center gap-2 text-[10px] font-black text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl uppercase tracking-widest border border-emerald-100">
            <Zap className="w-3.5 h-3.5 fill-current" />
            Access Open
          </div>
        ) : (
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 hover:text-[#0d2818] transition-colors group/btn uppercase tracking-[0.2em]">
            Examine Blueprint
            <ChevronRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </div>
        )}
      </div>
    </div>
  );
};

export default IdeaCard;