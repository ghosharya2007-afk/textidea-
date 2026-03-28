
export type SectorType = 
  | 'Science' 
  | 'Engineering' 
  | 'Arts' 
  | 'Architecture' 
  | 'Political' 
  | 'Social Welfare' 
  | 'Technology' 
  | 'Economics';

export interface User {
  id: string;
  name: string;
  type: 'creator' | 'institution';
  avatar: string;
  affiliation?: string;
  verified: boolean;
  bio?: string;
  role?: string;
  email?: string;
  phone?: string;
}

export interface Idea {
  id: string;
  creatorId: string;
  title: string;
  summary: string; // Shown to everyone
  fullDescription: string; // Only shown after unlock
  sector: SectorType;
  tags: string[];
  upvotes: number;
  timestamp: number;
  unlockedBy: string[]; // User IDs who have paid for contact
  aiEvaluation?: string;
  expertScore?: number;
  targetUserId?: string; // If submitted to a specific institution
}

export type PaymentMethod = 'rupay' | 'phonepe' | 'card' | 'upi';
