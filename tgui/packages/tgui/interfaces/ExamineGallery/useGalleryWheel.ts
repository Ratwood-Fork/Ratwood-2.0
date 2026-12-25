import { type RefObject, useRef } from 'react';

import { useNativeWheel } from '../common/useNativeWheel';
import type { PictureChange } from './pictureChange';
import type { PictureControls } from './Reader/MainPicture';

/** The zoom factor of one Ctrl and wheel step in, whose reciprocal a step out takes */
const ZOOM_WHEEL_STEP = 1.1;

const SCROLL_STEP_MS = 75;

/**
 * Ctrl and the wheel zoom the main picture and never the window, and a plain wheel turn reaches the picture before
 * the reader scrolls. A plain wheel turn over a thumbnail changes picture
 */
export const useGalleryWheel = (
  rootRef: RefObject<HTMLDivElement | null>,
  controlsRef: RefObject<PictureControls | null>,
  step: (direction: -1 | 1, change: PictureChange) => void,
) => {
  const lastScroll = useRef(0);
  useNativeWheel(rootRef, (event) => {
    if (!event.ctrlKey) {
      // Here and not in React, as a scroll waits only for a listener that is not passive
      controlsRef.current?.wheel(event);
      if (
        !(event.target as Element).closest(
          '.ExamineGallery__thumb, .ExamineGallery__plainThumb',
        )
      ) {
        return;
      }
      const now = performance.now();
      if (!event.deltaY || now - lastScroll.current < SCROLL_STEP_MS) {
        return;
      }
      lastScroll.current = now;
      step(event.deltaY > 0 ? 1 : -1, 'fade');
      return;
    }
    event.preventDefault();
    if (
      !event.deltaY ||
      !(event.target as Element).closest('.ExamineGallery__main')
    ) {
      return;
    }
    controlsRef.current?.zoom(
      event.deltaY < 0 ? ZOOM_WHEEL_STEP : 1 / ZOOM_WHEEL_STEP,
      event.clientX,
      event.clientY,
    );
  });
};
