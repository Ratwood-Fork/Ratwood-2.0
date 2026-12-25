import { useLayoutEffect } from 'react';

import type { Area } from '../../common/cardLayout';
import { readerMeasured, type ReadingBox } from './readingGeometry';
import type { ReaderState } from './readingState';

/** The reader's zoom range, which the view controls offer */
export type ZoomLimits = { min: number; max: number };

/** Reports the zoom limits of the reader, or of the card while not reading, and pulls the reader's zoom inside them */
export const useZoomLimits = (props: {
  readerRef: React.RefObject<HTMLDivElement | null>;
  reading: boolean;
  selectedArrived: boolean;
  limits: ReadingBox;
  readerArea: Area;
  readerState: ReaderState;
  onReaderChange: (state: ReaderState) => void;
  onZoomLimits: (limits: ZoomLimits) => void;
}) => {
  const {
    readerRef,
    reading,
    selectedArrived,
    limits,
    readerArea,
    readerState,
    onReaderChange,
    onZoomLimits,
  } = props;
  useLayoutEffect(() => {
    if (
      !selectedArrived ||
      (reading && !readerMeasured(readerRef.current, readerArea))
    ) {
      return;
    }
    onZoomLimits({ min: limits.zoomMin, max: limits.zoomMax });
    const clamped = Math.max(
      limits.zoomMin,
      Math.min(limits.zoomMax, readerState.zoom),
    );
    if (reading && readerState.zoom !== clamped) {
      onReaderChange({ ...readerState, zoom: clamped });
    }
  }, [
    limits.zoomMin,
    limits.zoomMax,
    reading,
    readerState.zoom,
    selectedArrived,
    readerArea.width,
    readerArea.height,
  ]);
};
