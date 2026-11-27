import { useState, type ImgHTMLAttributes } from "react";

/** Imagem com fallback visual (gradiente verde) caso a URL não carregue. */
export default function SmartImage({ className = "", alt, ...rest }: ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div className={`img-fallback ${className}`} role="img" aria-label={alt} />;
  }
  return <img className={className} alt={alt} onError={() => setFailed(true)} {...rest} />;
}
