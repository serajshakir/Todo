export interface TreeNode {
  id: string;
  label: string;
  children?: TreeNode[];
  isLeaf?: boolean;
  isLoading?: boolean;
}
