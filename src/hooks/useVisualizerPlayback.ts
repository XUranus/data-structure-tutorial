import {useState, useCallback, useEffect, useRef} from 'react';

export interface UseVisualizerPlaybackReturn {
  playing: boolean;
  currentStep: number;
  speed: number;
  setSpeed: (speed: number) => void;
  play: () => void;
  pause: () => void;
  stop: () => void;
  stepForward: () => void;
  stepBackward: () => void;
  reset: () => void;
  setCurrentStep: React.Dispatch<React.SetStateAction<number>>;
}

export default function useVisualizerPlayback(
  steps: any[],
  initialSpeed: number = 800,
): UseVisualizerPlaybackReturn {
  const [currentStep, setCurrentStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(initialSpeed);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = useCallback(() => {
    setPlaying(false);
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const play = useCallback(() => {
    if (currentStep >= steps.length - 1) {
      setCurrentStep(0);
    }
    setPlaying(true);
  }, [currentStep, steps.length]);

  const pause = useCallback(() => {
    stop();
  }, [stop]);

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= steps.length - 1) {
            stop();
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [playing, speed, steps.length, stop]);

  const stepForward = useCallback(() => {
    stop();
    setCurrentStep(prev => Math.min(steps.length - 1, prev + 1));
  }, [stop, steps.length]);

  const stepBackward = useCallback(() => {
    stop();
    setCurrentStep(prev => Math.max(0, prev - 1));
  }, [stop]);

  const reset = useCallback(() => {
    stop();
    setCurrentStep(0);
  }, [stop]);

  return {
    playing,
    currentStep,
    speed,
    setSpeed,
    play,
    pause,
    stop,
    stepForward,
    stepBackward,
    reset,
    setCurrentStep,
  };
}
