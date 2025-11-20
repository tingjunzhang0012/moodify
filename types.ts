export interface Song {
  id: string;
  title: string;
  imageUrl: string;
  audioUrl: string;
  prompt: string;
  mood: string;
  duration: string;
  createdAt: Date;
  status: 'generating' | 'complete' | 'error';
  tags: string[];
}

export interface MoodOption {
  id: string;
  label: string;
  color: string;
  icon: string;
  description: string;
}

export interface SunoGenerateResponse {
  id: string;
  status: string;
}

export interface SunoConfig {
  cookie: string;
}
