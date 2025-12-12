import { create } from 'zustand';

const useAppStore = create((set) => ({
  user: null,
  selectedSeats: [],
  // Add other global/local states here as needed
  // For example:
  // isLoading: false,
  // error: null,

  setUser: (user) => set({ user }),
  addSelectedSeat: (seat) =>
    set((state) => ({ selectedSeats: [...state.selectedSeats, seat] })),
  removeSelectedSeat: (seat) =>
    set((state) => ({
      selectedSeats: state.selectedSeats.filter((s) => s !== seat),
    })),
  clearSelectedSeats: () => set({ selectedSeats: [] }),
  // Add other actions here as needed
  // setIsLoading: (isLoading) => set({ isLoading }),
  // setError: (error) => set({ error }),
}));

export default useAppStore;