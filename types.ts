import { ReactNode } from 'react';

export enum CardType {
  POETRY = 'poetry',
  MUSIC = 'music',
  ZEN = 'zen',
  FATE = 'fate',
  BOOKS = 'books',
  GAME = 'game',
  ICHING = 'iching',
}

export interface GlassCardProps {
  children: ReactNode;
  className?: string;
  gridArea?: string; // CSS Grid area or specific tailwind classes for spanning
  delay?: number;
  onClick?: () => void;
  // Drag and Drop props
  id?: string;
  onReorder?: (sourceId: string, targetId: string) => void;
}

export interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
}