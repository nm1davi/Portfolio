// Marco uniforme para capturas reales.
const Frame = ({ image, alt = "", lazy = true, caption }) => (
  <figure className="frame">
    <div className="frame__inner" style={{ maxWidth: image.width }}>
      <img
        src={image.src}
        alt={alt}
        width={image.width}
        height={image.height}
        loading={lazy ? "lazy" : undefined}
        decoding="async"
      />
    </div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>
);

export default Frame;
