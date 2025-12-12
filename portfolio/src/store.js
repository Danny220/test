import { create } from 'zustand';

export const useStore = create((set) => ({
  currentSection: 'hero',
  isUIOpen: false,
  activeModal: null, // 'skills', 'settings', 'project:id'
  isMuted: false,
  graphicsQuality: 'high',

  setSection: (section) => set({ currentSection: section }),
  setUIOpen: (isOpen) => set({ isUIOpen: isOpen }),
  openModal: (modalId) => set({ isUIOpen: true, activeModal: modalId }),
  closeModal: () => set({ isUIOpen: false, activeModal: null }),
  toggleMute: () => set((state) => ({ isMuted: !state.isMuted })),
  setGraphics: (quality) => set({ graphicsQuality: quality }),
}));
