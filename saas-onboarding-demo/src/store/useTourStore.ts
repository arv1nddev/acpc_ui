import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface TourState {
  hasCompletedTour: boolean;
  hasSeenWelcome: boolean;
  isActive: boolean;
  currentStepIndex: number;
  interactiveActionCompleted: boolean; // For branching or interactive steps
  
  // Actions
  setHasSeenWelcome: (value: boolean) => void;
  startTour: () => void;
  stopTour: () => void;
  completeTour: () => void;
  skipTour: () => void;
  setStep: (index: number) => void;
  completeInteractiveAction: () => void;
  resetTour: () => void;
}

export const useTourStore = create<TourState>()(
  persist(
    (set, get) => ({
      hasCompletedTour: false,
      hasSeenWelcome: false,
      isActive: false,
      currentStepIndex: 0,
      interactiveActionCompleted: false,

      setHasSeenWelcome: (value) => set({ hasSeenWelcome: value }),
      
      startTour: () => {
        set({ 
          isActive: true, 
          currentStepIndex: 0, 
          interactiveActionCompleted: false 
        });
        // Analytics hook: track 'started_tour'
        console.log('[Analytics] Tour Started');
      },
      
      stopTour: () => set({ isActive: false }),
      
      completeTour: () => {
        set({ 
          hasCompletedTour: true, 
          isActive: false 
        });
        // Analytics hook: track 'completed_tour'
        console.log('[Analytics] Tour Completed');
      },
      
      skipTour: () => {
        set({ 
          hasCompletedTour: true, 
          isActive: false 
        });
        // Analytics hook: track 'skipped_tour'
        console.log('[Analytics] Tour Skipped at step', get().currentStepIndex);
      },
      
      setStep: (index) => {
        set({ currentStepIndex: index });
        // Analytics hook: track 'step_viewed'
        console.log('[Analytics] Step Viewed:', index);
      },
      
      completeInteractiveAction: () => set({ interactiveActionCompleted: true }),
      
      resetTour: () => set({ 
        hasCompletedTour: false, 
        hasSeenWelcome: false, 
        isActive: false, 
        currentStepIndex: 0,
        interactiveActionCompleted: false
      }),
    }),
    {
      name: 'saas-tour-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => localStorage),
    }
  )
);
