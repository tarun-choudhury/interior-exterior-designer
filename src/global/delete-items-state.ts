import { create } from 'zustand'

interface DeleteItemsState {
  globalItems: any[]
  setGlobalItems: (globalItems: any[]) => void
}

const useDeleteItemsState = create<DeleteItemsState>()((set) => ({
  globalItems: [],
  setGlobalItems: (globalItems: any[]) => set({ globalItems })
}))

export default useDeleteItemsState
