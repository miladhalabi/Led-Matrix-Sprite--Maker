import { create } from 'zustand'

const useHandleFrame = create((set) => ({
  frame : [],
  setFrame: (state) => set({ frame: state })
}))

export default useHandleFrame