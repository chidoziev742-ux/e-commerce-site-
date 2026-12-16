import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useOperationJournalStore = create(
  persist(
    (set, get) => ({
      operations: [],
      getOperation: (attemptId) => get().operations.find((operation) => operation.attemptId === attemptId),
      beginOperation: (operation) => {
        const existing = get().operations.find((item) => item.attemptId === operation.attemptId)
        if (existing) return existing
        const next = { ...operation, status: 'pending', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
        set({ operations: [next, ...get().operations].slice(0, 100) })
        return next
      },
      completeOperation: (attemptId, orderReference) => set({
        operations: get().operations.map((operation) =>
          operation.attemptId === attemptId
            ? { ...operation, status: 'succeeded', orderReference, updatedAt: new Date().toISOString() }
            : operation,
        ),
      }),
      failOperation: (attemptId, message) => set({
        operations: get().operations.map((operation) =>
          operation.attemptId === attemptId
            ? { ...operation, status: 'failed', message, updatedAt: new Date().toISOString() }
            : operation,
        ),
      }),
      clear: () => set({ operations: [] }),
    }),
    {
      name: 'velora.operation-journal.v1',
      storage: createJSONStorage(() => localStorage),
      version: 1,
    },
  ),
)
