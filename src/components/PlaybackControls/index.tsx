import React from 'react';
import Translate from '@docusaurus/Translate';

interface Props {
  playing: boolean;
  onPlay: () => void;
  onPause: () => void;
  onStepBackward: () => void;
  onStepForward: () => void;
  onReset: () => void;
  speed: number;
  onSpeedChange: (speed: number) => void;
  totalSteps: number;
  currentStep: number;
}

export default function PlaybackControls({
  playing,
  onPlay,
  onPause,
  onStepBackward,
  onStepForward,
  onReset,
  speed,
  onSpeedChange,
  totalSteps,
  currentStep,
}: Props) {
  return (
    <div className="visualizer-controls">
      <button className="visualizer-btn secondary" onClick={onReset}>
        ⟲ <Translate id="viz.reset">重置</Translate>
      </button>
      <button className="visualizer-btn secondary" onClick={onStepBackward}>
        ◀ <Translate id="viz.prev">上一步</Translate>
      </button>
      {playing ? (
        <button className="visualizer-btn" onClick={onPause}>
          ⏸ <Translate id="viz.pause">暂停</Translate>
        </button>
      ) : (
        <button className="visualizer-btn" onClick={onPlay} disabled={currentStep >= totalSteps - 1}>
          ▶ <Translate id="viz.play">播放</Translate>
        </button>
      )}
      <button className="visualizer-btn secondary" onClick={onStepForward}>
        <Translate id="viz.next">下一步</Translate> ▶
      </button>
      <span style={{fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)', marginLeft: '8px'}}>
        <Translate id="viz.speed">速度</Translate>:
      </span>
      <input
        type="range"
        min="100"
        max="2000"
        value={speed}
        onChange={e => onSpeedChange(Number(e.target.value))}
        className="speed-slider"
      />
      <span style={{fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>{speed}ms</span>
    </div>
  );
}
