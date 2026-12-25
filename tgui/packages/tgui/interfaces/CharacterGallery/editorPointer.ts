import type { PointerEvent } from 'react';

/** How far in screen pixels a press moves before it becomes a drag, so a click does not move the picture */
const DRAG_THRESHOLD_PX = 4;

/** Whether the press is one a framing editor drags with, the left or the right button */
export const isDragButton = (event: PointerEvent) =>
  event.button === 0 || event.button === 2;

/** Takes a press for a drag: the page does not act on it, and the element gets focus and every pointer event until release */
export const captureDrag = (event: PointerEvent, element: HTMLElement) => {
  event.preventDefault();
  element.focus();
  element.setPointerCapture(event.pointerId);
};

/** Whether the pointer is still under DRAG_THRESHOLD_PX from where it pressed, so the press is not yet a drag */
export const withinDragThreshold = (
  start: { pointerX: number; pointerY: number },
  event: { clientX: number; clientY: number },
) =>
  Math.hypot(event.clientX - start.pointerX, event.clientY - start.pointerY) <
  DRAG_THRESHOLD_PX;

/** The arrow keys' step in screen pixels, 10 with Shift held and 1 without */
export const nudgePixels = (shiftKey: boolean) => (shiftKey ? 10 : 1);

/** Each arrow key's direction as x and y, with right and down positive */
export const ARROW_DIRECTIONS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

/** 1 for a key that zooms in, -1 for one that zooms out and 0 for any other. = and _ share a key with + and - */
export const zoomKeyDirection = (key: string) => {
  if (key === '+' || key === '=') {
    return 1;
  }
  if (key === '-' || key === '_') {
    return -1;
  }
  return 0;
};
