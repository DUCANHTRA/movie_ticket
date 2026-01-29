import { create } from 'zustand';

const useAppStore = create((set) => ({
  user: null,
  selectedSeats: [],

  setUser: (user) => set({ user }),
  addSelectedSeat: (seat) =>
    set((state) => ({ selectedSeats: [...state.selectedSeats, seat] })),
  removeSelectedSeat: (seat) =>
    set((state) => ({
      selectedSeats: state.selectedSeats.filter((s) => s !== seat),
    })),
  clearSelectedSeats: () => set({ selectedSeats: [] }),
}));

export default useAppStore;