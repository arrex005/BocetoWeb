import { Link } from "react-router";
import { Home, Search } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-8xl mb-6">🔍</div>
        <h1 className="text-6xl mb-4">404</h1>
        <h2 className="text-3xl mb-6">Página no encontrada</h2>
        <p className="text-xl text-gray-600 mb-8">
          Lo sentimos, la página que buscas no existe
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <Home className="w-5 h-5" />
            Volver al inicio
          </Link>
          <Link
            to="/portafolio/startups"
            className="inline-flex items-center justify-center gap-2 border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            <Search className="w-5 h-5" />
            Ver portafolio
          </Link>
        </div>
      </div>
    </div>
  );
}
