import type { ImgHTMLAttributes } from 'react';

import { resolveAsset } from '../../assets';
import { pictureSizeLimitText, usePictureSize } from './pictureSize';

export const HEADSHOT_PANEL_SIZE = 350;

const PictureTooLarge = (props: { size: [number, number] | null }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      height: '100%',
      padding: '0.5em',
      boxSizing: 'border-box',
      textAlign: 'center',
      color: 'var(--color-label, #a3968a)',
    }}
  >
    {props.size && pictureSizeLimitText(...props.size)}
  </div>
);

/** A picture drawn once its size is read, with the pixel cap's note in its place when it is over the cap */
export const CappedPicture = (
  props: Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'onError'> & {
    src: string;
    onSize?: (width: number, height: number) => void;
    onError?: () => void;
  },
) => {
  const { src, onSize, onError, ...image } = props;
  const picture = usePictureSize(src, onSize, onError);
  if (picture.tooLarge) {
    return <PictureTooLarge size={picture.size} />;
  }
  return (
    picture.drawable && (
      <img src={resolveAsset(src)} onError={onError} {...image} />
    )
  );
};

type HeadshotFrameProps = {
  src: string;
  zoom: number;
  x: number;
  y: number;
  onSize?: (width: number, height: number) => void;
  onError?: () => void;
};

/**
 * A headshot shown as a square, filling the width it is given.
 *
 * The picture covers the square, keeping its proportions, then zooms about the point at X and Y
 * percent. That point sits at the same percentage of the frame and of the zoomed picture, so each axis
 * slides the picture by its percentage of whatever overflows the frame at that zoom.
 *
 * Its size is read before it is drawn, and one over the pixel cap is never drawn.
 *
 * DM's headshot_picture_style in character_gallery_images.dm writes the same style for the chat and
 * the Character tab.
 */
export const HeadshotFrame = (props: HeadshotFrameProps) => {
  const { src, zoom, x, y, onSize, onError } = props;
  return (
    <div style={{ width: '100%', aspectRatio: '1', overflow: 'hidden' }}>
      <CappedPicture
        src={src}
        onSize={onSize}
        onError={onError}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: `${x}% ${y}%`,
          transform: `scale(${zoom / 100})`,
          transformOrigin: `${x}% ${y}%`,
        }}
      />
    </div>
  );
};
