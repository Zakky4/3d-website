export interface UISectionProps {
  opacity: number;
  title: string;
  subtitle: string;
  description: string;
  align?: 'left' | 'right' | 'center';
}

export interface ScrollState {
  offset: number; // 0 to 1
  delta: number;
}