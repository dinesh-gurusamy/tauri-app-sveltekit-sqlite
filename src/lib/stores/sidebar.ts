import { writable } from 'svelte/store';

const stored = typeof window !== 'undefined' ? localStorage.getItem('sidebar:collapsible') : null;
const initialState = (stored as 'icon' | 'offcanvas' | null) || 'icon';

export const sidebarCollapsible = writable<'icon' | 'offcanvas'>(initialState);

sidebarCollapsible.subscribe((value) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('sidebar:collapsible', value);
  }
});