import { create } from "zustand";

const useCounterStore = create((set) => ({
  count: 0,

  increase: () =>
    set((state) => ({
      count: state.count + 1 > 15 ? 15 : state.count + 1,
    })),

  decrease: () =>
    set((state) => ({
      count: state.count - 1 < 0 ? 0 : state.count - 1,
    })),

  increaseBy5: () =>
    set((state) => ({
      count: state.count + 5 > 15 ? 15 : state.count + 5,
    })),

  decreaseBy5: () =>
    set((state) => ({
      count: state.count - 5 < 0 ? 0 : state.count - 5,
    })),

  reset: () =>
    set((state) => ({
      count: state.count = 0
    })),
}));

export default useCounterStore;
