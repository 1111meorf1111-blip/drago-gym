
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface TrainingAdvice {
  tip: string;
  category: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
