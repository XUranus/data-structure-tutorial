import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: '线性结构',
      items: [
        'chapter01-array/index',
        'chapter02-linked-list/index',
        'chapter03-stack-queue/index',
      ],
    },
    {
      type: 'category',
      label: '哈希与树',
      items: [
        'chapter04-hash-table/index',
        'chapter05-tree/index',
        'chapter06-heap/index',
      ],
    },
    {
      type: 'category',
      label: '图与算法',
      items: [
        'chapter07-graph/index',
        'chapter08-sorting/index',
        'chapter09-searching/index',
      ],
    },
  ],
};

export default sidebars;
