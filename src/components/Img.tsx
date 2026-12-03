import type { ImgHTMLAttributes } from 'react';

/** A project screenshot or poster with its 800px version for small slots (*-800.jpg beside it). */
export default function Shot({ src = '', sizes = '(min-width: 1024px) 40vw, 100vw', ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const small = /^\/images\/(projects|graphics)\//.test(src) ? src.replace(/\.jpg$/, '-800.jpg') : '';
  return <img src={src} srcSet={small ? `${small} 800w, ${src} 1600w` : undefined} sizes={small ? sizes : undefined} {...rest} />;
}
