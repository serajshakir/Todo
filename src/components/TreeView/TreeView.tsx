
import React, { useState } from 'react';
import type{ TreeNode } from './types';
import { mockTreeData } from './mockData';

interface TreeNodeProps {
  node: TreeNode;
  onAdd: (parentId: string) => void;
  onRemove: (id: string) => void;
  onEdit: (id: string, label: string) => void;
  level?: number;
}

const TreeNodeItem: React.FC<TreeNodeProps> = ({ node, onAdd, onRemove, onEdit, level = 0 }) => {
  const [expanded, setExpanded] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editValue, setEditValue] = useState(node.label);

  const handleToggle = () => setExpanded((e) => !e);
  const handleEdit = () => setEditing(true);
  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => setEditValue(e.target.value);
  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setEditing(false);
    onEdit(node.id, editValue);
  };

  return (
    <div
      className="treeview-card"
      style={{ marginLeft: level * 16 }}
    >
      <span
        onClick={handleToggle}
        className={
          'treeview-icon ' +
          (node.children?.length ? 'treeview-icon-branch' : 'treeview-icon-leaf')
        }
      >
        {node.children && node.children.length > 0 ? (expanded ? '▼' : '▶') : '•'}
      </span>
      {editing ? (
        <form onSubmit={handleEditSubmit} style={{ display: 'inline' }}>
          <input
            value={editValue}
            onChange={handleEditChange}
            onBlur={handleEditSubmit}
            autoFocus
            className="treeview-input"
          />
        </form>
      ) : (
        <span onDoubleClick={handleEdit} className="treeview-label">{node.label}</span>
      )}
      <button onClick={() => onAdd(node.id)} title="Add child" className="treeview-btn-add">＋</button>
      <button onClick={() => onRemove(node.id)} title="Remove" className="treeview-btn-remove">🗑️</button>
      <button onClick={handleEdit} title="Edit" className="treeview-btn-edit">✏️</button>
      {expanded && node.children && (
        <div className="treeview-children">
          {node.children.map((child) => (
            <TreeNodeItem
              key={child.id}
              node={child}
              onAdd={onAdd}
              onRemove={onRemove}
              onEdit={onEdit}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const TreeView: React.FC = () => {
  const [tree, setTree] = useState<TreeNode[]>(mockTreeData);

  // Helper to find and update a node recursively
  const updateNode = (nodes: TreeNode[], id: string, cb: (node: TreeNode) => void): TreeNode[] =>
    nodes.map((node) => {
      if (node.id === id) {
        const newNode = { ...node };
        cb(newNode);
        return newNode;
      }
      if (node.children) {
        return { ...node, children: updateNode(node.children, id, cb) };
      }
      return node;
    });

  const handleAdd = (parentId: string) => {
    setTree((prev) =>
      updateNode(prev, parentId, (node) => {
        if (!node.children) node.children = [];
        node.children.push({ id: `${parentId}-${node.children.length + 1}`, label: 'New Node' });
      })
    );
  };

  const handleRemove = (id: string) => {
    const removeNode = (nodes: TreeNode[]): TreeNode[] =>
      nodes.filter((node) => node.id !== id).map((node) => ({
        ...node,
        children: node.children ? removeNode(node.children) : undefined,
      }));
    setTree((prev) => removeNode(prev));
  };

  const handleEdit = (id: string, label: string) => {
    setTree((prev) => updateNode(prev, id, (node) => { node.label = label; }));
  };

  return (
    <div className="bg-white rounded shadow p-4 max-w-xl mx-auto">
      <h3 className="text-lg font-bold mb-2 text-blue-700">Tree View</h3>
      {tree.map((node) => (
        <TreeNodeItem key={node.id} node={node} onAdd={handleAdd} onRemove={handleRemove} onEdit={handleEdit} />
      ))}
    </div>
  );
};

export default TreeView;
