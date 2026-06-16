import React, {useMemo} from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import useVisualizerPlayback from '@site/src/hooks/useVisualizerPlayback';
import PlaybackControls from '@site/src/components/PlaybackControls';

interface Step {
  nodes: (number | null)[];
  highlight: number[];
  newNode?: number;
  description: string;
}

interface Props {
  initialList?: number[];
  operation?: 'insertHead' | 'insertTail' | 'delete' | 'search' | 'reverse';
  value?: number;
  deleteIndex?: number;
}

const DEFAULT_LIST = [3, 7, 1, 9, 4];

function generateSteps(list: number[], op: string, val?: number, deleteIdx?: number): Step[] {
  const steps: Step[] = [];
  const nodes = [...list];

  if (op === 'insertHead') {
    const v = val ?? 99;
    steps.push({nodes: [...nodes], highlight: [], description: translate({message: `在链表头部插入节点 ${v}`, id: 'viz.ll.insertHead.start'})});
    steps.push({nodes: [v, ...nodes], highlight: [0], description: translate({message: `创建新节点 ${v}，将其 next 指向原头节点`, id: 'viz.ll.insertHead.create'})});
    steps.push({nodes: [v, ...nodes], highlight: [0], description: translate({message: `头指针指向新节点 ${v}，插入完成！`, id: 'viz.ll.insertHead.done'})});
  } else if (op === 'insertTail') {
    const v = val ?? 99;
    steps.push({nodes: [...nodes], highlight: [], description: translate({message: `在链表尾部插入节点 ${v}`, id: 'viz.ll.insertTail.start'})});
    steps.push({nodes: [...nodes], highlight: [nodes.length - 1], description: translate({message: `遍历到尾节点 ${nodes[nodes.length - 1]}`, id: 'viz.ll.insertTail.traverse'})});
    steps.push({nodes: [...nodes, v], highlight: [nodes.length], description: translate({message: `将尾节点的 next 指向新节点 ${v}`, id: 'viz.ll.insertTail.link'})});
    steps.push({nodes: [...nodes, v], highlight: [nodes.length], description: translate({message: `新节点 ${v} 成为尾节点，插入完成！`, id: 'viz.ll.insertTail.done'})});
  } else if (op === 'delete') {
    const idx = deleteIdx ?? 2;
    steps.push({nodes: [...nodes], highlight: [idx], description: translate({message: `删除索引 ${idx} 处的节点（值 = ${nodes[idx]}）`, id: 'viz.ll.delete.start'})});
    steps.push({nodes: [...nodes], highlight: [idx - 1, idx], description: translate({message: `找到前驱节点 ${nodes[idx - 1]}，修改其 next 指针`, id: 'viz.ll.delete.prev'})});
    const newNodes = nodes.filter((_, i) => i !== idx);
    steps.push({nodes: newNodes, highlight: [], description: translate({message: `前驱节点指向后继节点，删除完成！`, id: 'viz.ll.delete.done'})});
  } else if (op === 'search') {
    const t = val ?? 9;
    steps.push({nodes: [...nodes], highlight: [], description: translate({message: `搜索值 ${t}，从头节点开始遍历`, id: 'viz.ll.search.start'})});
    for (let i = 0; i < nodes.length; i++) {
      if (nodes[i] === t) {
        steps.push({nodes: [...nodes], highlight: [i], description: translate({message: `找到！节点 ${i} 的值为 ${t}`, id: 'viz.ll.search.found'})});
        return steps;
      }
      steps.push({nodes: [...nodes], highlight: [i], description: translate({message: `节点 ${i} 的值为 ${nodes[i]} ≠ ${t}，继续`, id: 'viz.ll.search.check'})});
    }
    steps.push({nodes: [...nodes], highlight: [], description: translate({message: `遍历完成，未找到 ${t}`, id: 'viz.ll.search.notfound'})});
  } else if (op === 'reverse') {
    steps.push({nodes: [...nodes], highlight: [], description: translate({message: `开始反转链表`, id: 'viz.ll.reverse.start'})});
    const reversed = [...nodes].reverse();
    for (let i = 0; i < Math.ceil(nodes.length / 2); i++) {
      const j = nodes.length - 1 - i;
      steps.push({
        nodes: [...reversed],
        highlight: [i, j],
        description: translate({message: `反转指针：节点 ${j}(${nodes[j]}) 指向节点 ${j-1}(${nodes[j-1]})`, id: 'viz.ll.reverse.swap'}),
      });
    }
    steps.push({nodes: reversed, highlight: reversed.map((_, i) => i), description: translate({message: `链表反转完成！`, id: 'viz.ll.reverse.done'})});
  }
  return steps;
}

export default function LinkedListVisualizer({initialList, operation = 'search', value, deleteIndex = 2}: Props) {
  const list = initialList ?? DEFAULT_LIST;
  const steps = useMemo(() => generateSteps(list, operation, value, deleteIndex), [list, operation, value, deleteIndex]);
  const {playing, currentStep, speed, setSpeed, play, pause, stepForward, stepBackward, reset} = useVisualizerPlayback(steps, 1000);

  const step = steps[currentStep];

  return (
    <div className="visualizer-container">
      <div className="visualizer-title">
        <Translate id="viz.ll.title">链表操作可视化</Translate>
      </div>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60px', flexWrap: 'wrap', gap: '0', padding: '12px 0'}}>
        {step.nodes.map((val, i) => (
          <div key={i} className="ll-node">
            <div className={`ll-node-box ${step.highlight.includes(i) ? 'highlight' : ''}`}>
              {val}
            </div>
            {i < step.nodes.length - 1 && <span className="ll-arrow">→</span>}
          </div>
        ))}
        <span className="ll-arrow" style={{marginLeft: '4px', color: 'var(--ifm-color-emphasis-400)'}}>∅</span>
      </div>
      <div className="step-info">
        <span className="step-label">
          <Translate id="viz.ll.step" values={{current: String(currentStep + 1), total: String(steps.length)}}>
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
