import { Link } from "react-router-dom";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const NotFound = () => {
  useDocumentTitle("Página no encontrada");
  return (
    <section className="not-found wrap">
      <p className="not-found__code">Error 404</p>
      <h1>Esta página no existe.</h1>
      <p>Puede que el enlace esté mal escrito o que el proyecto haya cambiado de dirección.</p>
      <Link to="/" className="button">Ir al inicio</Link>
    </section>
  );
};

export default NotFound;
