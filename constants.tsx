
import React from 'react';
import { 
  FlaskConical, 
  Settings, 
  Palette, 
  Building2, 
  Users, 
  Globe2, 
  Cpu, 
  TrendingUp 
} from 'lucide-react';
import { SectorType, Idea, User } from './types';

export const SECTORS: { id: SectorType; icon: React.ReactNode; color: string; tags: string[] }[] = [
  { id: 'Science', icon: <FlaskConical className="w-5 h-5" />, color: 'bg-blue-500', tags: ['Biotech', 'Graphene', 'Quantum', 'Physics', 'Chemistry'] },
  { id: 'Engineering', icon: <Settings className="w-5 h-5" />, color: 'bg-emerald-500', tags: ['Robotics', 'Civil', 'Mechanical', 'Aerospace', 'Systems'] },
  { id: 'Arts', icon: <Palette className="w-5 h-5" />, color: 'bg-pink-500', tags: ['Digital Art', 'Generative', 'Traditional', 'Sculpture', 'Mixed Media'] },
  { id: 'Architecture', icon: <Building2 className="w-5 h-5" />, color: 'bg-orange-500', tags: ['Sustainable', 'Urbanism', 'Smart Cities', 'Minimalist', 'Modular'] },
  { id: 'Political', icon: <Globe2 className="w-5 h-5" />, color: 'bg-purple-500', tags: ['Governance', 'Diplomacy', 'Voting Systems', 'Policy', 'Advocacy'] },
  { id: 'Social Welfare', icon: <Users className="w-5 h-5" />, color: 'bg-cyan-500', tags: ['Education', 'Healthcare', 'Poverty', 'Refugees', 'Equality'] },
  { id: 'Technology', icon: <Cpu className="w-5 h-5" />, color: 'bg-indigo-500', tags: ['AI', 'Blockchain', 'Web3', 'Cybersecurity', 'IoT'] },
  { id: 'Economics', icon: <TrendingUp className="w-5 h-5" />, color: 'bg-yellow-500', tags: ['Fintech', 'Markets', 'Circular Economy', 'Macro', 'Crypto'] },
];

export const MOCK_USERS: User[] = [
  { 
    id: 'u1', 
    name: 'Dr. Sarah Chen', 
    type: 'creator', 
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200', 
    verified: true,
    bio: 'Material scientist focusing on neural recovery and graphene applications.',
    email: 'sarah.chen@lab.edu'
  },
  { 
    id: 'u2', 
    name: 'MIT Innovation Lab', 
    type: 'institution', 
    avatar: 'https://images.unsplash.com/photo-1594322436404-5a0526db4d13?auto=format&fit=crop&q=80&w=200', 
    affiliation: 'Massachusetts Institute of Technology', 
    verified: true,
    role: 'Academic Institution'
  },
  { 
    id: 'u3', 
    name: 'Elon Musk', 
    type: 'institution', 
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=200', 
    affiliation: 'SpaceX / Tesla / X', 
    verified: true,
    role: 'Venture Capitalist & Engineer',
    bio: 'Interested in multi-planetary species and sustainable energy solutions.'
  },
  { 
    id: 'u4', 
    name: 'Mark Zuckerberg', 
    type: 'institution', 
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200', 
    affiliation: 'Meta', 
    verified: true,
    role: 'Tech Executive',
    bio: 'Exploring the future of human connection and spatial computing.'
  },
  {
    id: 'u_nasa',
    name: 'NASA Jet Propulsion Lab',
    type: 'institution',
    avatar: 'https://images.unsplash.com/photo-1614728263952-84ea206f99b6?auto=format&fit=crop&q=80&w=200',
    affiliation: 'NASA',
    verified: true,
    role: 'Government Agency',
    bio: 'Seeking breakthroughs in deep space propulsion and habitat sustainability.'
  },
  {
    id: 'u_microsoft',
    name: 'Microsoft Research',
    type: 'institution',
    avatar: 'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?auto=format&fit=crop&q=80&w=200',
    affiliation: 'Microsoft',
    verified: true,
    role: 'Corporate R&D',
    bio: 'Advancing the state of the art in computing and AI.'
  },
  {
    id: 'u_who',
    name: 'WHO Innovation Hub',
    type: 'institution',
    avatar: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=200',
    affiliation: 'World Health Organization',
    verified: true,
    role: 'Global Health',
    bio: 'Scaling health innovations for global impact.'
  },
  {
    id: 'u_yc',
    name: 'Y Combinator',
    type: 'institution',
    avatar: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=200',
    affiliation: 'YC',
    verified: true,
    role: 'Startup Accelerator',
    bio: 'Investing in founders at the earliest stages.'
  }
];

export const MOCK_IDEAS: Idea[] = [
  {
    id: 'i1',
    creatorId: 'u1',
    title: 'Graphene-Based Neural Interface',
    summary: 'A new non-invasive graphene mesh for bridging damaged spinal neural pathways.',
    fullDescription: 'Detailed technical specifications of the graphene lattice structure, including the biocompatibility test results and the proprietary wireless signal relay system that bridges T3-T5 spinal sections.',
    sector: 'Science',
    tags: ['Graphene', 'Biotech', 'Healthcare'],
    upvotes: 1240,
    timestamp: Date.now() - 1000 * 60 * 60 * 24,
    unlockedBy: ['u2'],
    expertScore: 94,
    aiEvaluation: "High impact potential for neurology. Strategic value for recovery clinics is massive."
  },
  {
    id: 'i2',
    creatorId: 'u1',
    title: 'Vertical Slum Forests',
    summary: 'Modular, low-cost architectural structures integrating hydroponics in urban slums.',
    fullDescription: 'The full blueprint involves using recycled shipping containers as the core frame, with a localized rain-water harvesting system that provides 80% of required irrigation autonomously.',
    sector: 'Architecture',
    tags: ['Urbanism', 'Sustainable'],
    upvotes: 890,
    timestamp: Date.now() - 1000 * 60 * 60 * 48,
    unlockedBy: [],
    expertScore: 82
  }
];

export const PRICING = {
  institutionReveal: 50,
  creatorReachOut: 10
};
