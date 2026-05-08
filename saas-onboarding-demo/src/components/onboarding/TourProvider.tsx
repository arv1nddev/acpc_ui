"use client";

import React, { useEffect, useRef } from "react";
import { driver, DriveStep, Config } from "driver.js";
import "driver.js/dist/driver.css";
import { useTourStore } from "@/store/useTourStore";
import WelcomeModal from "./WelcomeModal";
import { useRouter, usePathname } from "next/navigation";

interface TourProviderProps {
  children: React.ReactNode;
}

export default function TourProvider({ children }: TourProviderProps) {
  const { 
    isActive, 
    hasSeenWelcome, 
    hasCompletedTour, 
    stopTour, 
    completeTour, 
    skipTour,
    setStep,
    currentStepIndex,
    interactiveActionCompleted
  } = useTourStore();
  
  const router = useRouter();
  const pathname = usePathname();
  const driverObj = useRef<ReturnType<typeof driver> | null>(null);

  // Define steps
  // We use Tailwind classes inside popoverClass to override the default Driver.js UI and give it a modern SaaS look.
  const steps: DriveStep[] = [
    {
      element: "#tour-sidebar",
      popover: {
        title: "Main Navigation",
        description: "Access all your modules from this sidebar. It's fully responsive and collapses on mobile.",
        side: "right",
        align: "start"
      }
    },
    {
      element: "#tour-header-search",
      popover: {
        title: "Global Search",
        description: "Quickly find documents, settings, or users using the global search or shortcut Cmd+K.",
        side: "bottom",
        align: "center"
      }
    },
    {
      element: "#tour-interactive-btn",
      popover: {
        title: "Interactive Action Required",
        description: "Click this button to see how the system handles interactive branching. You must click it to proceed!",
        side: "top",
        align: "center",
        onNextClick: (el, step, opts) => {
          // Prevent moving to the next step if the action isn't completed
          const isDone = useTourStore.getState().interactiveActionCompleted;
          if (!isDone) {
            // Shake the popover or show an alert (we can just prevent default)
            const popoverEl = document.querySelector('.driver-popover');
            popoverEl?.animate([
              { transform: 'translatex(0)' },
              { transform: 'translatex(-5px)' },
              { transform: 'translatex(5px)' },
              { transform: 'translatex(0)' }
            ], { duration: 300 });
            return;
          }
          driverObj.current?.moveNext();
        }
      }
    },
    {
      element: "#tour-stats",
      popover: {
        title: "Analytics Dashboard",
        description: "View your real-time analytics. This data updates live as users interact with your app.",
        side: "top",
        align: "start"
      }
    }
  ];

  useEffect(() => {
    // Only initialize if active
    if (!isActive) {
      if (driverObj.current) {
        driverObj.current.destroy();
        driverObj.current = null;
      }
      return;
    }

    const totalSteps = steps.length;

    // Initialize Driver.js
    driverObj.current = driver({
      showProgress: true,
      progressText: "Step {{current}} of {{total}}",
      animate: true,
      smoothScroll: true,
      allowClose: true,
      overlayColor: "rgba(0, 0, 0, 0.6)", // Darken overlay
      popoverClass: "modern-driver-popover", // Custom class defined in globals.css
      steps: steps,
      
      // Events
      onHighlightStarted: (element, step, options) => {
        const stepIndex = steps.findIndex(s => s.element === step.element);
        setStep(stepIndex >= 0 ? stepIndex : 0);
      },
      onDestroyed: (element, step, options) => {
        // If destroyed before completion, it means it was skipped/closed
        const isLastStep = useTourStore.getState().currentStepIndex === steps.length - 1;
        if (!isLastStep && useTourStore.getState().isActive) {
          skipTour();
        } else if (isLastStep) {
          completeTour();
        }
      },
    });

    // Start tour from the saved index (if persisting mid-tour)
    // Small timeout to ensure DOM is ready
    setTimeout(() => {
      driverObj.current?.drive(currentStepIndex);
    }, 100);

    return () => {
      driverObj.current?.destroy();
    };
  }, [isActive]);

  return (
    <>
      {!hasSeenWelcome && !hasCompletedTour && !isActive && <WelcomeModal />}
      {children}
    </>
  );
}
