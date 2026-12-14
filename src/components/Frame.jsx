import { useRef, useState } from "react";

// Marco uniforme para capturas reales.
// Si la imagen trae `full` y se pasa `zoom`, se puede abrir ampliada en un diálogo
// (teclado: Enter para abrir, Esc para cerrar).
const Frame = ({ image, alt = "", lazy = true, caption, zoom = false }) => {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const canZoom = zoom && image.full;
  const tall = image.height / image.width > 1.4;
  const wide = image.width / image.height > 3;

  const img = (
    <img
      src={image.src}
      alt={alt}
      width={image.width}
      height={image.height}
      loading={lazy ? "lazy" : undefined}
      decoding="async"
    />
  );

  const show = () => {
    setOpen(true);
    requestAnimationFrame(() => dialog.current?.showModal());
  };
  const close = () => dialog.current?.close();

  return (
    <figure className={`frame${tall ? " frame--tall" : ""}${wide ? " frame--wide" : ""}`}>
      <div className="frame__inner" style={{ maxWidth: image.width }}>
        {canZoom ? (
          <button type="button" className="frame__zoom" onClick={show} aria-label={`Ampliar: ${alt}`}>
            {img}
            <span className="frame__hint" aria-hidden="true">Ampliar</span>
          </button>
        ) : (
          img
        )}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
      {canZoom && open && (
        <dialog
          ref={dialog}
          className="lightbox"
          aria-label={alt}
          onClose={() => setOpen(false)}
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <div className="lightbox__bar">
            <p>{caption || alt}</p>
            <button type="button" className="button button--quiet" onClick={close}>Cerrar</button>
          </div>
          <div className="lightbox__scroll">
            <img src={image.full.src} alt={alt} width={image.full.width} height={image.full.height} />
          </div>
        </dialog>
      )}
    </figure>
  );
};

export default Frame;
