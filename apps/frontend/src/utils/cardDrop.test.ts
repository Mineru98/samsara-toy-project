import { describe, expect, it } from 'vitest';
import type { ColumnWithCards } from '../api/types';
import { insertIndexAt, resolveCardDrop } from './cardDrop';

function column(id: string, cardIds: readonly string[]): ColumnWithCards {
  const timestamps = { createdAt: '', updatedAt: '' };
  return {
    id,
    boardId: 'board',
    title: id,
    position: 0,
    ...timestamps,
    cards: cardIds.map((cardId, position) => ({
      id: cardId,
      columnId: id,
      title: cardId,
      description: '',
      position,
      ...timestamps,
    })),
  };
}

const columns = [column('todo', ['a', 'b', 'c']), column('doing', ['d']), column('done', [])];

describe('insertIndexAt', () => {
  const rects = [
    { top: 0, height: 100 },
    { top: 110, height: 100 },
  ];

  it('picks the gap by card midpoints', () => {
    expect(insertIndexAt(rects, 49)).toBe(0);
    expect(insertIndexAt(rects, 50)).toBe(1);
    expect(insertIndexAt(rects, 159)).toBe(1);
    expect(insertIndexAt(rects, 160)).toBe(2);
  });

  it('uses the first slot of an empty column', () => {
    expect(insertIndexAt([], 300)).toBe(0);
  });
});

describe('resolveCardDrop', () => {
  it('accounts for the removed card when moving down in the same column', () => {
    expect(resolveCardDrop(columns, 'a', 'todo', 2)?.position).toBe(1);
    expect(resolveCardDrop(columns, 'a', 'todo', 3)?.position).toBe(2);
  });

  it('keeps the gap index when moving up in the same column', () => {
    expect(resolveCardDrop(columns, 'c', 'todo', 0)?.position).toBe(0);
  });

  it('ignores both gaps next to the dragged card', () => {
    expect(resolveCardDrop(columns, 'b', 'todo', 1)).toBeNull();
    expect(resolveCardDrop(columns, 'b', 'todo', 2)).toBeNull();
  });

  it('uses the gap index in another column, including an empty one', () => {
    expect(resolveCardDrop(columns, 'a', 'doing', 1)).toEqual({
      columnId: 'doing',
      insertIndex: 1,
      position: 1,
    });
    expect(resolveCardDrop(columns, 'a', 'done', 0)?.position).toBe(0);
  });

  it('ignores a card that is no longer on the board', () => {
    expect(resolveCardDrop(columns, 'gone', 'todo', 0)).toBeNull();
  });
});
