import type { TreeNode } from './types';

export const mockTreeData: TreeNode[] = [
  {
    id: '1',
    label: 'Root',
    children: [
      {
        id: '1-1',
        label: 'Child 1',
        children: [
          { id: '1-1-1', label: 'Leaf 1', isLeaf: true },
          { id: '1-1-2', label: 'Leaf 2', isLeaf: true }
        ]
      },
      {
        id: '1-2',
        label: 'Child 2',
        children: []
      }
    ]
  }
];
