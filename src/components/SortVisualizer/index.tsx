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
}

interface Props {
  algorithm?: 'bubble' | 'insertion' | 'selection' | 'quick' | 'merge';
  initialArray?: number[];
}

const DEFAULT_ARRAY = [38, 27, 43, 3, 9, 82, 10];

function bubbleSortSteps(arr: number[]): Step[] {
  const steps: Step[] = [];
  const a = [...arr];
  const sorted: number[] = [];
  steps.push({array: [...a], highlight: [], sorted: [...sorted], description: translate({message: '开始冒泡排序，从左到右比较相邻元素', id: 'viz.sort.bubble.start'})});

  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      steps.push({array: [...a], highlight: [], comparing: [j, j + 1], sorted: [...sorted], description: translate({message: `比较 a[${j}]=${a[j]} 和 a[${j+1}]=${a[j+1]}`, id: 'viz.sort.bubble.compare'})});
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push({array: [...a], highlight: [], swapping: [j, j + 1], sorted: [...sorted], description: translate({message: `${a[j+1]} > ${a[j]}，交换！`, id: 'viz.sort.bubble.swap'})});
      }
    }
    sorted.push(a.length - 1 - i);
    steps.push({array: [...a], highlight: [], sorted: [...sorted], description: translate({message: `第 ${i + 1} 轮结束，${a[a.length - 1 - i]} 已就位`, id: 'viz.sort.bubble.round'})});
  }
  sorted.push(0);
  steps.push({array: [...a], highlight: [], sorted: a.map((_, i) => i), description: translate({message: '排序完成！', id: 'viz.sort.done'})});
  return steps;
}

function insertionSortSteps(arr: number[]): Step[] {
  const steps: Step[] = [];
  const a = [...arr];
  const sorted: number[] = [0];
  steps.push({array: [...a], highlight: [0], sorted: [0], description: translate({message: '开始插入排序，第一个元素视为已排序', id: 'viz.sort.insertion.start'})});

  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    steps.push({array: [...a], highlight: [i], sorted: [...sorted], description: translate({message: `取出 a[${i}]=${key}，准备插入到已排序部分`, id: 'viz.sort.insertion.pick'})});
    let j = i - 1;
    while (j >= 0 && a[j] > key) {
      steps.push({array: [...a], highlight: [], comparing: [j, j + 1], sorted: [...sorted], description: translate({message: `a[${j}]=${a[j]} > ${key}，右移`, id: 'viz.sort.insertion.shift'})});
      a[j + 1] = a[j];
      j--;
    }
    a[j + 1] = key;
    sorted.push(i);
    steps.push({array: [...a], highlight: [j + 1], sorted: [...sorted], description: translate({message: `将 ${key} 插入到位置 ${j + 1}`, id: 'viz.sort.insertion.place'})});
  }
  steps.push({array: [...a], highlight: [], sorted: a.map((_, i) => i), description: translate({message: '排序完成！', id: 'viz.sort.done'})});
  return steps;
}

function selectionSortSteps(arr: number[]): Step[] {
  const steps: Step[] = [];
  const a = [...arr];
  const sorted: number[] = [];
  steps.push({array: [...a], highlight: [], sorted: [], description: translate({message: '开始选择排序，每轮找最小值放到前面', id: 'viz.sort.selection.start'})});

  for (let i = 0; i < a.length - 1; i++) {
    let minIdx = i;
    steps.push({array: [...a], highlight: [i], sorted: [...sorted], description: translate({message: `第 ${i + 1} 轮：假设最小值在位置 ${i}（值=${a[i]}）`, id: 'viz.sort.selection.round'})});
    for (let j = i + 1; j < a.length; j++) {
      steps.push({array: [...a], highlight: [minIdx], comparing: [j], sorted: [...sorted], description: translate({message: `比较 a[${j}]=${a[j]} 与当前最小值 ${a[minIdx]}`, id: 'viz.sort.selection.compare'})});
      if (a[j] < a[minIdx]) {
        minIdx = j;
        steps.push({array: [...a], highlight: [minIdx], sorted: [...sorted], description: translate({message: `发现更小值 ${a[minIdx]} 在位置 ${minIdx}`, id: 'viz.sort.selection.newmin'})});
      }
    }
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      steps.push({array: [...a], swapping: [i, minIdx], highlight: [], sorted: [...sorted], description: translate({message: `交换 a[${i}] 和 a[${minIdx}]`, id: 'viz.sort.selection.swap'})});
    }
    sorted.push(i);
    steps.push({array: [...a], highlight: [], sorted: [...sorted], description: translate({message: `${a[i]} 已就位于位置 ${i}`, id: 'viz.sort.selection.placed'})});
  }
  sorted.push(a.length - 1);
  steps.push({array: [...a], highlight: [], sorted: a.map((_, i) => i), description: translate({message: '排序完成！', id: 'viz.sort.done'})});
  return steps;
}

function quickSortSteps(arr: number[]): Step[] {
  const steps: Step[] = [];
  const a = [...arr];
  const sorted: number[] = [];

  steps.push({array: [...a], highlight: [], sorted: [], description: translate({message: '开始快速排序，选择基准值进行分区', id: 'viz.sort.quick.start'})});

  function qs(low: number, high: number) {
    if (low >= high) {
      if (low === high) sorted.push(low);
      return;
    }
    const pivot = a[high];
    steps.push({array: [...a], highlight: [high], sorted: [...sorted], description: translate({message: `选择基准值 pivot = a[${high}] = ${pivot}`, id: 'viz.sort.quick.pivot'})});
    let i = low - 1;
    for (let j = low; j < high; j++) {
      steps.push({array: [...a], highlight: [high], comparing: [j], sorted: [...sorted], description: translate({message: `比较 a[${j}]=${a[j]} 与 pivot=${pivot}`, id: 'viz.sort.quick.compare'})});
      if (a[j] <= pivot) {
        i++;
        [a[i], a[j]] = [a[j], a[i]];
        if (i !== j) {
          steps.push({array: [...a], highlight: [high], swapping: [i, j], sorted: [...sorted], description: translate({message: `${a[i]} ≤ ${pivot}，交换到左侧`, id: 'viz.sort.quick.swap'})});
        }
      }
    }
    [a[i + 1], a[high]] = [a[high], a[i + 1]];
    const pi = i + 1;
    sorted.push(pi);
    steps.push({array: [...a], highlight: [pi], sorted: [...sorted], description: translate({message: `基准值 ${pivot} 就位于位置 ${pi}`, id: 'viz.sort.quick.partition'})});
    qs(low, pi - 1);
    qs(pi + 1, high);
  }

  qs(0, a.length - 1);
  steps.push({array: [...a], highlight: [], sorted: a.map((_, i) => i), description: translate({message: '排序完成！', id: 'viz.sort.done'})});
  return steps;
}

function mergeSortSteps(arr: number[]): Step[] {
  const steps: Step[] = [];
  const a = [...arr];

  steps.push({array: [...a], highlight: [], sorted: [], description: translate({message: '开始归并排序，将数组不断二分再合并', id: 'viz.sort.merge.start'})});

  // Track which indices are "active" (being worked on) for visual feedback
  function ms(left: number, right: number, depth: number) {
    if (left >= right) return;

    const mid = Math.floor((left + right) / 2);

    // Divide phase: highlight the subarray being divided
    const subIndices = Array.from({length: right - left + 1}, (_, i) => left + i);
    steps.push({
      array: [...a],
      highlight: subIndices,
      sorted: [],
      description: translate({
        message: `第 ${depth + 1} 层分割：子数组 [${left}..${right}] 分为 [${left}..${mid}] 和 [${mid + 1}..${right}]`,
        id: 'viz.sort.merge.divide',
      }),
    });

    ms(left, mid, depth + 1);
    ms(mid + 1, right, depth + 1);

    // Merge phase
    const temp: number[] = [];
    let i = left;
    let j = mid + 1;

    steps.push({
      array: [...a],
      comparing: [left, mid + 1],
      highlight: subIndices,
      sorted: [],
      description: translate({
        message: `合并 [${left}..${mid}] 和 [${mid + 1}..${right}]`,
        id: 'viz.sort.merge.mergeStart',
      }),
    });

    while (i <= mid && j <= right) {
      steps.push({
        array: [...a],
        comparing: [i, j],
        highlight: [],
        sorted: [],
        description: translate({
          message: `比较 a[${i}]=${a[i]} 和 a[${j}]=${a[j]}`,
          id: 'viz.sort.merge.compare',
        }),
      });
      if (a[i] <= a[j]) {
        temp.push(a[i]);
        i++;
      } else {
        temp.push(a[j]);
        j++;
      }
    }

    while (i <= mid) {
      temp.push(a[i]);
      i++;
    }

    while (j <= right) {
      temp.push(a[j]);
      j++;
    }

    // Copy merged result back
    for (let k = 0; k < temp.length; k++) {
      a[left + k] = temp[k];
    }

    const mergedIndices = Array.from({length: right - left + 1}, (_, k) => left + k);
    steps.push({
      array: [...a],
      swapping: mergedIndices,
      highlight: [],
      sorted: [],
      description: translate({
        message: `合并结果：[${temp.join(', ')}] 写回位置 [${left}..${right}]`,
        id: 'viz.sort.merge.result',
      }),
    });
  }

  ms(0, a.length - 1, 0);
  steps.push({array: [...a], highlight: [], sorted: a.map((_, i) => i), description: translate({message: '排序完成！', id: 'viz.sort.done'})});
  return steps;
}

export default function SortVisualizer({algorithm = 'bubble', initialArray}: Props) {
  const algorithms = {
    bubble: {name: translate({message: '冒泡排序', id: 'viz.sort.name.bubble'}), fn: bubbleSortSteps},
    insertion: {name: translate({message: '插入排序', id: 'viz.sort.name.insertion'}), fn: insertionSortSteps},
    selection: {name: translate({message: '选择排序', id: 'viz.sort.name.selection'}), fn: selectionSortSteps},
    quick: {name: translate({message: '快速排序', id: 'viz.sort.name.quick'}), fn: quickSortSteps},
    merge: {name: translate({message: '归并排序', id: 'viz.sort.name.merge'}), fn: mergeSortSteps},
  };
  const arr = initialArray ?? DEFAULT_ARRAY;
  const algo = algorithms[algorithm];
  const steps = useMemo(() => algo.fn(arr), [algo, arr]);
  const {playing, currentStep, speed, setSpeed, play, pause, stepForward, stepBackward, reset} = useVisualizerPlayback(steps, 600);

  const step = steps[currentStep];
  const maxVal = Math.max(...step.array);

  const getBarClass = (i: number) => {
    if (step.sorted?.includes(i)) return 'sorted';
    if (step.swapping?.includes(i)) return 'swapping';
    if (step.comparing?.includes(i)) return 'comparing';
    if (step.highlight.includes(i)) return 'highlight';
    return '';
  };

  const getBarColor = (i: number) => {
    const cls = getBarClass(i);
    if (cls === 'sorted') return '#10b981';
    if (cls === 'swapping') return '#ef4444';
    if (cls === 'comparing') return '#f59e0b';
    if (cls === 'highlight') return '#3b82f6';
    return 'var(--ifm-color-emphasis-300)';
  };

  return (
    <div className="visualizer-container">
      <div className="visualizer-title">
        {algo.name} <Translate id="viz.sort.title">可视化</Translate>
      </div>
      <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'center', height: '200px', gap: '6px', padding: '0 12px'}}>
        {step.array.map((val, i) => (
          <div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, maxWidth: '60px'}}>
            <span style={{fontSize: '0.75rem', fontWeight: 600, marginBottom: '4px'}}>{val}</span>
            <div style={{
              width: '100%',
              height: `${(val / maxVal) * 160}px`,
              background: getBarColor(i),
              borderRadius: '4px 4px 0 0',
              transition: 'all 0.3s ease',
              minHeight: '8px',
            }} />
            <span style={{fontSize: '0.65rem', color: 'var(--ifm-color-emphasis-500)', marginTop: '2px'}}>{i}</span>
          </div>
        ))}
      </div>
      <div className="step-info">
        <span className="step-label">
          <Translate id="viz.sort.step" values={{current: String(currentStep + 1), total: String(steps.length)}}>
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
