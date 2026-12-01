// Marco para capturas: notebook para apps de escritorio/web y tablet
// para apps móviles. Se dibuja con CSS, sin imágenes.
const Screen = ({ image, alt = "", lazy = true }) => {
  // .screen__glass agrega el brillo del vidrio sobre la captura
  const img = (
    <div className="screen__glass">
      <img
        src={image.src}
        alt={alt}
        width={image.width}
        height={image.height}
        loading={lazy ? "lazy" : undefined}
      />
    </div>
  );

  if (image.device === "tablet") {
    return <div className="screen screen--tablet">{img}</div>;
  }

  return (
    <div className="screen screen--desktop">
      <div className="screen__lid">{img}</div>
      <div className="screen__base" aria-hidden="true" />
    </div>
  );
};

export default Screen;
