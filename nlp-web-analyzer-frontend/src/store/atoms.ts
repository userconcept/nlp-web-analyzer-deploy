import { atom } from 'jotai';

// Theme Atom:

export type Theme = 'light' | 'dark';

const initialTheme =
    localStorage.getItem('theme') === 'light' ? 'light' : 'dark';

export const themeAtom = atom<Theme>(initialTheme);
