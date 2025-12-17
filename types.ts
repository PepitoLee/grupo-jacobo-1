export type CursorType = 'default' | 'hover' | 'text' | 'magnetic';

export interface CursorContextType {
  cursorType: CursorType;
  setCursorType: (type: CursorType) => void;
  cursorText: string;
  setCursorText: (text: string) => void;
}

export enum RoutesPath {
  HOME = '/',
  ABOUT = '/nosotros',
  PROJECTS = '/proyectos',
  LEGAL = '/legal'
}