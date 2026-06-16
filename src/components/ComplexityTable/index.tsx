import React from 'react';
import Translate from '@docusaurus/Translate';

interface ComplexityRow {
  name: string;
  best: string;
  average: string;
  worst: string;
  space: string;
  stable: boolean;
}

interface Props {
  title?: string;
  data: ComplexityRow[];
}

function getBadgeClass(val: string, column?: string): string {
  if (column === 'space') {
    if (val.includes('1') && !val.includes('n') && !val.includes('log')) return 'best';
    if (val.includes('log')) return 'average';
    return 'worst';
  }
  if (val.includes('1') && !val.includes('n') && !val.includes('log')) return 'best';
  if (val.includes('log') || val === 'O(n)' || val === 'O(n+k)') return 'average';
  return 'worst';
}

export default function ComplexityTable({title, data}: Props) {
  return (
    <div style={{overflowX: 'auto', margin: '1.5rem 0'}}>
      {title && <div className="visualizer-title">{title}</div>}
      <table>
        <thead>
          <tr>
            <th><Translate id="complexity.algorithm">算法</Translate></th>
            <th><Translate id="complexity.best">最好时间</Translate></th>
            <th><Translate id="complexity.average">平均时间</Translate></th>
            <th><Translate id="complexity.worst">最坏时间</Translate></th>
            <th><Translate id="complexity.space">空间</Translate></th>
            <th><Translate id="complexity.stability">稳定性</Translate></th>
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              <td style={{fontWeight: 600}}>{row.name}</td>
              <td><span className={`complexity-badge ${getBadgeClass(row.best)}`}>{row.best}</span></td>
              <td><span className={`complexity-badge ${getBadgeClass(row.average)}`}>{row.average}</span></td>
              <td><span className={`complexity-badge ${getBadgeClass(row.worst)}`}>{row.worst}</span></td>
              <td><span className={`complexity-badge ${getBadgeClass(row.space, 'space')}`}>{row.space}</span></td>
              <td>
                {row.stable
                  ? <Translate id="complexity.stable">Stable</Translate>
                  : <Translate id="complexity.unstable">Unstable</Translate>
                }
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
