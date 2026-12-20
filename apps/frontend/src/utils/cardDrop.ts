import type { ColumnWithCards } from '../api/types';

export interface CardDropTarget {
  readonly columnId: string;
  /** Gap between the rendered cards (0 = above the first card). */
  readonly insertIndex: number;
  /** Position the move endpoint expects. */
  readonly position: number;
}

export interface VerticalRect {
  readonly top: number;
  readonly height: number;
}

export function insertIndexAt(cardRects: readonly VerticalRect[], pointerY: number): number {
  const index = cardRects.findIndex((rect) => pointerY < rect.top + rect.height / 2);
  return index === -1 ? cardRects.length : index;
}

/** Returns null when the drop would leave the card where it already is. */
export function resolveCardDrop(
  columns: readonly ColumnWithCards[],
  cardId: string,
  columnId: string,
  insertIndex: number,
): CardDropTarget | null {
  const source = columns.find((column) => column.cards.some((card) => card.id === cardId));
  if (!source) {
    return null;
  }
  if (source.id !== columnId) {
    return { columnId, insertIndex, position: insertIndex };
  }
  const sourceIndex = source.cards.findIndex((card) => card.id === cardId);
  // The server removes the card before inserting it, so later gaps shift up by one.
  const position = insertIndex > sourceIndex ? insertIndex - 1 : insertIndex;
  return position === sourceIndex ? null : { columnId, insertIndex, position };
}
