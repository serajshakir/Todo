
import React, { useState } from 'react';
import type { KanbanColumn, KanbanCard } from './types';
import { mockKanbanData } from './mockData';

const KanbanBoard: React.FC = () => {
  const [columns, setColumns] = useState<KanbanColumn[]>(mockKanbanData);
  const [dragged, setDragged] = useState<{card: KanbanCard, fromCol: string} | null>(null);

  const handleAddCard = (colId: string) => {
    const title = prompt('Card title?');
    if (!title) return;
    setColumns(cols => cols.map(col =>
      col.id === colId
        ? { ...col, cards: [...col.cards, { id: `${colId}-${col.cards.length + 1}`, title }] }
        : col
    ));
  };

  const handleDeleteCard = (colId: string, cardId: string) => {
    setColumns(cols => cols.map(col =>
      col.id === colId
        ? { ...col, cards: col.cards.filter(card => card.id !== cardId) }
        : col
    ));
  };

  const handleEditCard = (colId: string, cardId: string) => {
    const title = prompt('Edit card title?');
    if (!title) return;
    setColumns(cols => cols.map(col =>
      col.id === colId
        ? { ...col, cards: col.cards.map(card => card.id === cardId ? { ...card, title } : card) }
        : col
    ));
  };

  // Drag and drop handlers
  const handleDragStart = (card: KanbanCard, fromCol: string) => setDragged({ card, fromCol });
  const handleDrop = (toCol: string) => {
    if (!dragged) return;
    setColumns(cols => cols.map(col => {
      if (col.id === dragged.fromCol) {
        return { ...col, cards: col.cards.filter(c => c.id !== dragged.card.id) };
      }
      if (col.id === toCol) {
        return { ...col, cards: [...col.cards, dragged.card] };
      }
      return col;
    }));
    setDragged(null);
  };

  return (
    <div style={{ display: 'flex', gap: 16, overflowX: 'auto' }}>
      {columns.map(col => (
        <div
          key={col.id}
          onDragOver={e => e.preventDefault()}
          onDrop={() => handleDrop(col.id)}
          style={{
            background: '#f4f4f4',
            borderRadius: 8,
            minWidth: 250,
            padding: 12,
            boxShadow: '0 2px 8px #0001',
            flex: '0 0 250px',
            display: 'flex',
            flexDirection: 'column',
            maxHeight: 400
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <h3 style={{ margin: 0 }}>{col.title}</h3>
            <button onClick={() => handleAddCard(col.id)} title="Add card">＋</button>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {col.cards.map(card => (
              <div
                key={card.id}
                draggable
                onDragStart={() => handleDragStart(card, col.id)}
                style={{
                  background: 'linear-gradient(90deg, #f8fafc 60%, #e0e7ef 100%)',
                  borderRadius: 8,
                  padding: 12,
                  boxShadow: '0 2px 8px #0002',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'grab',
                  border: '1px solid #e5e7eb',
                  marginBottom: 4
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span style={{
                    display: 'inline-block',
                    width: 28,
                    height: 28,
                    borderRadius: '50%',
                    background: '#c7d2fe',
                    color: '#3730a3',
                    fontWeight: 700,
                    fontSize: 16,
                    textAlign: 'center',
                    lineHeight: '28px',
                  }}>{card.title[0]}</span>
                  <span onDoubleClick={() => handleEditCard(col.id, card.id)} style={{ fontWeight: 500, color: '#334155', fontSize: 15 }}>{card.title}</span>
                  <span style={{
                    background: '#fef9c3',
                    color: '#b45309',
                    borderRadius: 6,
                    fontSize: 12,
                    padding: '2px 8px',
                    marginLeft: 8
                  }}>Task</span>
                </div>
                <span style={{ display: 'flex', gap: 4 }}>
                  <button onClick={() => handleEditCard(col.id, card.id)} title="Edit" style={{ color: '#2563eb', background: '#eff6ff', borderRadius: 4, padding: '0 4px', border: 'none' }}>✏️</button>
                  <button onClick={() => handleDeleteCard(col.id, card.id)} title="Delete" style={{ color: '#dc2626', background: '#fee2e2', borderRadius: 4, padding: '0 4px', border: 'none' }}>🗑️</button>
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default KanbanBoard;
