import React, {useState, useCallback, useEffect, useRef} from 'react';
import Translate, {translate} from '@docusaurus/Translate';

interface TreeNode {
  val: number;
  left: TreeNode | null;
  right: TreeNode | null;
}

interface Step {
  tree: TreeNode | null;
  highlight: number[];
  path: number[];
  description: string;
}

function insertBST(root: TreeNode | null, val: number): TreeNode {
  if (!root) return {val, left: null, right: null};
  if (val < root.val) root.left = insertBST(root.left, val);
  else root.right = insertBST(root.right, val);
  return root;
}

function cloneTree(node: TreeNode | null): TreeNode | null {
  if (!node) return null;
  return {val: node.val, left: cloneTree(node.left), right: cloneTree(node.right)};
}

function generateInsertSteps(values: number[]): Step[] {
  const steps: Step[] = [];
  let root: TreeNode | null = null;

  steps.push({tree: null, highlight: [], path: [], description: translate({message: '从空树开始，逐个插入节点', id: 'viz.tree.insert.start'})});

  for (const val of values) {
    const path: number[] = [];
    let current = root;
    while (current) {
      path.push(current.val);
      if (val < current.val) current = current.left!;
      else current = current.right!;
    }
    if (path.length > 0) {
      steps.push({
        tree: cloneTree(root),
        highlight: [],
        path: [...path],
        description: translate({message: `插入 ${val}：从根节点出发，路径为 ${path.join(' → ')}`, id: 'viz.tree.insert.traverse'}),
      });
    }
    root = insertBST(root, val);
    steps.push({
      tree: cloneTree(root),
      highlight: [val],
      path: [],
      description: translate({message: `将 ${val} 插入到正确位置`, id: 'viz.tree.insert.done'}),
    });
  }
  return steps;
}

function generateSearchSteps(root: TreeNode | null, target: number): Step[] {
  const steps: Step[] = [];
  let current = root;
  const path: number[] = [];

  steps.push({tree: cloneTree(root), highlight: [], path: [], description: translate({message: `搜索值 ${target}，从根节点开始`, id: 'viz.tree.search.start'})});

  while (current) {
    path.push(current.val);
    if (current.val === target) {
      steps.push({tree: cloneTree(root), highlight: [target], path: [...path], description: translate({message: `找到！${target} 在树中，搜索路径：${path.join(' → ')}`, id: 'viz.tree.search.found'})});
      return steps;
    }
    const branchDesc = target < current.val
      ? translate({message: `当前节点 ${current.val} > ${target}，向左子树`, id: 'viz.tree.search.branchLeft'})
      : translate({message: `当前节点 ${current.val} < ${target}，向右子树`, id: 'viz.tree.search.branchRight'});
    steps.push({tree: cloneTree(root), highlight: [], path: [...path], description: branchDesc});
    current = target < current.val ? current.left! : current.right!;
  }
  steps.push({tree: cloneTree(root), highlight: [], path: [...path], description: translate({message: `搜索路径 ${path.join(' → ')} 未找到 ${target}`, id: 'viz.tree.search.notFound'})});
  return steps;
}

interface Props {
  values?: number[];
  operation?: 'insert' | 'search';
  searchTarget?: number;
}

const DEFAULT_VALUES = [50, 30, 70, 20, 40, 60, 80];

function TreeSVG({tree, highlight, path}: {tree: TreeNode | null; highlight: number[]; path: number[]}) {
  if (!tree) return <div style={{textAlign: 'center', padding: '20px', color: 'var(--ifm-color-emphasis-500)'}}><Translate id="viz.tree.emptyTree">空树</Translate></div>;

  const levels: TreeNode[][] = [];
  const queue: {node: TreeNode; level: number}[] = [{node: tree, level: 0}];
  while (queue.length > 0) {
    const {node, level} = queue.shift()!;
    if (!levels[level]) levels[level] = [];
    levels[level].push(node);
    if (node.left) queue.push({node: node.left, level: level + 1});
    if (node.right) queue.push({node: node.right, level: level + 1});
  }

  const nodeRadius = 20;
  const levelHeight = 60;
  const width = 400;
  const height = levels.length * levelHeight + 40;

  const positions = new Map<TreeNode, {x: number; y: number}>();

  function layoutTree(node: TreeNode | null, x: number, y: number, spread: number) {
    if (!node) return;
    positions.set(node, {x, y});
    layoutTree(node.left, x - spread, y + levelHeight, spread * 0.55);
    layoutTree(node.right, x + spread, y + levelHeight, spread * 0.55);
  }
  layoutTree(tree, width / 2, 30, width / 4);

  const edges: JSX.Element[] = [];
  const nodes: JSX.Element[] = [];

  function renderNode(node: TreeNode | null) {
    if (!node) return;
    const pos = positions.get(node)!;
    const isHighlight = highlight.includes(node.val);
    const isPath = path.includes(node.val);

    if (node.left) {
      const childPos = positions.get(node.left)!;
      edges.push(
        <line key={`e-${node.val}-${node.left.val}`} x1={pos.x} y1={pos.y} x2={childPos.x} y2={childPos.y}
          stroke="var(--ifm-color-emphasis-300)" strokeWidth="2" />
      );
    }
    if (node.right) {
      const childPos = positions.get(node.right)!;
      edges.push(
        <line key={`e-${node.val}-${node.right.val}`} x1={pos.x} y1={pos.y} x2={childPos.x} y2={childPos.y}
          stroke="var(--ifm-color-emphasis-300)" strokeWidth="2" />
      );
    }

    let fill = 'var(--ifm-background-surface-color)';
    let stroke = 'var(--ifm-color-emphasis-300)';
    let textColor = 'var(--ifm-font-color-base)';
    if (isHighlight) {
      fill = '#3b82f6'; stroke = '#2563eb'; textColor = 'white';
    } else if (isPath) {
      fill = '#fef3c7'; stroke = '#f59e0b'; textColor = '#92400e';
    }

    nodes.push(
      <g key={`n-${node.val}`}>
        <circle cx={pos.x} cy={pos.y} r={nodeRadius} fill={fill} stroke={stroke} strokeWidth="2" />
        <text x={pos.x} y={pos.y + 5} textAnchor="middle" fontSize="13" fontWeight="700" fill={textColor}>
          {node.val}
        </text>
      </g>
    );
    renderNode(node.left);
    renderNode(node.right);
  }
  renderNode(tree);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{display: 'block', margin: '0 auto', maxWidth: '100%'}}>
      {edges}{nodes}
    </svg>
  );
}

export default function TreeVisualizer({values, operation = 'insert', searchTarget}: Props) {
  const vals = values ?? DEFAULT_VALUES;
  const allSteps = operation === 'search'
    ? (() => {
        let root: TreeNode | null = null;
        for (const v of vals) root = insertBST(root, v);
        return generateSearchSteps(root, searchTarget ?? 60);
      })()
    : generateInsertSteps(vals);

  const [currentStep, setCurrentStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1000);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const step = allSteps[currentStep];

  const stop = useCallback(() => {
    setPlaying(false);
    if (timerRef.current) { clearInterval(timerRef.current); timerRef.current = null; }
  }, []);

  useEffect(() => {
    if (playing) {
      timerRef.current = setInterval(() => {
        setCurrentStep(prev => {
          if (prev >= allSteps.length - 1) { stop(); return prev; }
          return prev + 1;
        });
      }, speed);
    }
    return () => stop();
  }, [playing, speed, allSteps.length, stop]);

  return (
    <div className="visualizer-container">
      <div className="visualizer-title">
        <Translate id="viz.tree.title">二叉搜索树可视化</Translate>
      </div>
      <TreeSVG tree={step.tree} highlight={step.highlight} path={step.path} />
      <div className="step-info">
        <span className="step-label">
          <Translate id="viz.tree.step" values={{current: String(currentStep + 1), total: String(allSteps.length)}}>
            {'步骤 {current}/{total}'}
          </Translate>
        </span>
        <span>{step.description}</span>
      </div>
      <div className="visualizer-controls">
        <button className="visualizer-btn secondary" onClick={() => { stop(); setCurrentStep(0); }}>⟲ <Translate id="viz.reset">重置</Translate></button>
        <button className="visualizer-btn secondary" onClick={() => { stop(); setCurrentStep(Math.max(0, currentStep - 1)); }}>◀ <Translate id="viz.prev">上一步</Translate></button>
        {playing ? (
          <button className="visualizer-btn" onClick={stop}>⏸ <Translate id="viz.pause">暂停</Translate></button>
        ) : (
          <button className="visualizer-btn" onClick={() => { if (currentStep >= allSteps.length - 1) setCurrentStep(0); setPlaying(true); }} disabled={currentStep >= allSteps.length - 1}>
            ▶ <Translate id="viz.play">播放</Translate>
          </button>
        )}
        <button className="visualizer-btn secondary" onClick={() => { stop(); setCurrentStep(Math.min(allSteps.length - 1, currentStep + 1)); }}>
          <Translate id="viz.next">下一步</Translate> ▶
        </button>
        <span style={{fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)', marginLeft: '8px'}}><Translate id="viz.speed">速度</Translate>:</span>
        <input type="range" min="200" max="3000" value={speed} onChange={e => setSpeed(Number(e.target.value))} className="speed-slider" />
        <span style={{fontSize: '0.8rem', color: 'var(--ifm-color-emphasis-600)'}}>{speed}ms</span>
      </div>
    </div>
  );
}
