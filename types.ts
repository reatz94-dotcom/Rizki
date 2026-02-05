
export enum MissionStatus {
  AVAILABLE = 'AVAILABLE',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED'
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  points: number;
  category: 'Waste' | 'Water' | 'Energy' | 'Plants';
  status: MissionStatus;
  icon: string;
}

export interface User {
  name: string;
  points: number;
  level: number;
  completedMissions: string[];
  streak: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
