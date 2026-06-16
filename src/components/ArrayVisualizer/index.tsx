import React, {useMemo} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import useVisualizerPlayback from '@site/src/hooks/useVisualizerPlayback';
import PlaybackControls from '@site/src/components/PlaybackControls';

interface Step {
  array: number[];
  highlight: number[];
  comparing?: number[];
  swapping?: number[];
  sorted?: number[];
  description: string;
  line?: number;
}

interface Props {
  initialArray?: number[];
  operation?: 'insert' | 'delete' | 'search' | 'reverse';
  targetValue?: number;
  insertIndex?: number;
}

const DEFAULT_ARRAY = [3, 7, 1, 9, 4, 6, 2, 8, 5];

function generateSteps(arr: number[], op: string, target?: number, insertIdx?: number): Step[] {
  const steps: Step[] = [];
  const a = [...arr];

  if (op === 'search') {
    const t = target ?? 4;
    steps.push({array: [...a], highlight: [], description: translate({message: `开始线性搜索，目标值 = ${t}`, id: 'viz.array.search.start'}), line: 1});
    for (let i = 0; i < a.length; i++) {
      if (a[i] === t) {
        steps.push({array: [...a], highlight: [i], description: translate({message: `找到！a[${i}] = ${t}，搜索结束`, id: 'viz.array.search.found'}), line: 4});
        return steps;
      }
      steps.push({array: [...a], highlight: [], comparing: [i], description: translate({message: `检查 a[${i}] = ${a[i]}，不等于 ${t}，继续`, id: 'viz.array.search.check'}), line: 3});
    }
    steps.push({array: [...a], highlight: [], description: translate({message: `遍历完成，未找到 ${t}`, id: 'viz.array.search.notfound'}), line: 5});
  } else if (op === 'insert') {
    const idx = insertIdx ?? 3;
    const val = 99;
    steps.push({array: [...a], highlight: [], description: translate({message: `在索引 ${idx} 处插入值 ${val}`, id: 'viz.array.insert.start'}), line: 1});
    a.push(0);
    steps.push({array: [...a], highlight: [a.length - 1], description: translate({message: `先在末尾扩展一个位置`, id: 'viz.array.insert.expand'}), line: 2});
    for (let i = a.length - 1; i > idx; i--) {
      a[i] = a[i - 1];
      steps.push({array: [...a], highlight: [i], comparing: [i - 1], description: translate({message: `将 a[${i-1}] = ${a[i-1]} 向右移动到 a[${i}]`, id: 'viz.array.insert.shift'}), line: 3});
    }
    a[idx] = val;
    steps.push({array: [...a], highlight: [idx], description: translate({message: `将 ${val} 放入 a[${idx}]，插入完成！`, id: 'viz.array.insert.done'}), line: 4});
  } else if (op === 'delete') {
    const idx = insertIdx ?? 2;
    steps.push({array: [...a], highlight: [idx], description: translate({message: `删除索引 ${idx} 处的元素 a[${idx}] = ${a[idx]}`, id: 'viz.array.delete.start'}), line: 1});
    for (let i = idx; i < a.length - 1; i++) {
      a[i] = a[i + 1];
      steps.push({array: [...a], highlight: [i], comparing: [i + 1], description: translate({message: `将 a[${i+1}] = ${a[i+1]} 向左移动到 a[${i}]`, id: 'viz.array.delete.shift'}), line: 2});
    }
    a.pop();
    steps.push({array: [...a], highlight: [], description: translate({message: `删除完成！数组长度减 1`, id: 'viz.array.delete.done'}), line: 3});
  } else if (op === 'reverse') {
    steps.push({array: [...a], highlight: [], description: translate({message: `开始反转数组，使用双指针法`, id: 'viz.array.reverse.start'}), line: 1});
    let left = 0, right = a.length - 1;
    while (left < right) {
      steps.push({array: [...a], highlight: [], comparing: [left, right], description: translate({message: `左指针 a[${left}] = ${a[left]}，右指针 a[${right}] = ${a[right]}`, id: 'viz.array.reverse.compare'}), line: 3});
      [a[left], a[right]] = [a[right], a[left]];
      steps.push({array: [...a], highlight: [], swapping: [left, right], description: translate({message: `交换 a[${left}] 和 a[${right}]`, id: 'viz.array.reverse.swap'}), line: 4});
      left++;
      right--;
    }
    steps.push({array: [...a], highlight: a.map((_, i) => i), description: translate({message: `反转完成！`, id: 'viz.array.reverse.done'}), line: 5});
  }
  return steps;
}

export default function ArrayVisualizer({initialArray, operation = 'search', targetValue, insertIndex}: Props) {
  const arr = initialArray ?? DEFAULT_ARRAY;
  const steps = useMemo(() => generateSteps(arr, operation, targetValue, insertIndex), [arr, operation, targetValue, insertIndex]);
  const {playing, currentStep, speed, setSpeed, play, pause, stepForward, stepBackward, reset} = useVisualizerPlayback(steps, 800);

  const step = steps[currentStep];

  const getCellClass = (i: number) => {
    if (step.sorted?.includes(i)) return 'array-cell sorted';
    if (step.swapping?.includes(i)) return 'array-cell swapping';
    if (step.comparing?.includes(i)) return 'array-cell comparing';
    if (step.highlight.includes(i)) return 'array-cell highlight';
    return 'array-cell';
  };

  return (
    <div className="visualizer-container">
      <div className="visualizer-title">
        <Translate id="viz.array.title">数组操作可视化</Translate>
      </div>
      <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'center', minHeight: '80px', flexWrap: 'wrap', gap: '4px'}}>
        {step.array.map((val, i) => (
          <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <div className={getCellClass(i)}>
              {val}
              <span className="array-index">{i}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="step-info">
        <span className="step-label">
          <Translate id="viz.array.step" values={{current: String(currentStep + 1), total: String(steps.length)}}>
            {'步骤 {current}/{total}'}
          </Translate>
        </span>
        <span>{step.description}</span>
      </div>
      <PlaybackControls
        playing={playing}
        onPlay={play}
        onPause={pause}
        onStepBackward={stepBackward}
        onStepForward={stepForward}
        onReset={reset}
        speed={speed}
        onSpeedChange={setSpeed}
        totalSteps={steps.length}
        currentStep={currentStep}
      />
    </div>
  );
}
