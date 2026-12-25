/** Screen pixels per layout pixel of an element measured as bounds, which tgui's scaling can make differ from 1 */
export const layoutScale = (element: HTMLElement, bounds: DOMRect) =>
  bounds.width / element.offsetWidth || 1;

/** A pointer's position from the element's top left corner in layout pixels, with the element's layoutScale */
export const layoutPoint = (
  element: HTMLElement,
  clientX: number,
  clientY: number,
) => {
  const bounds = element.getBoundingClientRect();
  const scale = layoutScale(element, bounds);
  return {
    x: (clientX - bounds.left) / scale,
    y: (clientY - bounds.top) / scale,
    scale,
  };
};
