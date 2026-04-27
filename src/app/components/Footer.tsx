import { Link } from "react-router";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-white mb-4">Para startups</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/startups/aplicar" className="hover:text-white transition-colors">
                  Aplicar
                </Link>
              </li>
              <li>
                <Link to="/startups/proceso" className="hover:text-white transition-colors">
                  Proceso
                </Link>
              </li>
              <li>
                <Link to="/startups/criterios" className="hover:text-white transition-colors">
                  Criterios
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Para inversores</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/portafolio/oportunidades" className="hover:text-white transition-colors">
                  Oportunidades
                </Link>
              </li>
              <li>
                <Link to="/inversores" className="hover:text-white transition-colors">
                  Co-inversión
                </Link>
              </li>
              <li>
                <Link to="/inversores" className="hover:text-white transition-colors">
                  Acceso
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Sobre nosotros</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/nosotros" className="hover:text-white transition-colors">
                  Nuestro Modelo
                </Link>
              </li>
              <li>
                <Link to="/equipo" className="hover:text-white transition-colors">
                  Equipo
                </Link>
              </li>
              <li>
                <Link to="/prensa" className="hover:text-white transition-colors">
                  Prensa
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-white mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/terminos" className="hover:text-white transition-colors">
                  Términos
                </Link>
              </li>
              <li>
                <Link to="/privacidad" className="hover:text-white transition-colors">
                  Privacidad
                </Link>
              </li>
              <li>
                <Link to="/contacto" className="hover:text-white transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Degree Startups. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
