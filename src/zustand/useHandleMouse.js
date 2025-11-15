import { create } from 'zustand'

const useHandleMouse = create((set) => ({
  isDown : "no",
  setIsDown: (state) => set({ isDown: state })
}))

export default useHandleMouse


