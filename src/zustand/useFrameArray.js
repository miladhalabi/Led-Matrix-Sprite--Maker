import { create } from 'zustand'

const useFrameArray = create((set) => ({
  selectedFrame : "",
  setSelectedFrame : (frame) => set({selectedFrame : frame}),
  frameArray : [],
  setFrameArray: (state) => set({ frameArray: state })
}))

export default useFrameArray