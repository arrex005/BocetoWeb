import { Link } from "react-router";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [startupsOpen, setStartupsOpen] = useState(false);
  const [portfolioOpen, setPortfolioOpen] = useState(false);

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="text-2xl font-bold text-blue-600">
            Degree Startups
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                Startups
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-48 bg-white border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link
                  to="/startups/aplicar"
                  className="block px-4 py-2 hover:bg-gray-50"
                >
                  Aplicar
                </Link>
                <Link
                  to="/startups/proceso"
                  className="block px-4 py-2 hover:bg-gray-50"
                >
                  Proceso
                </Link>
                <Link
                  to="/startups/criterios"
                  className="block px-4 py-2 hover:bg-gray-50"
                >
                  Criterios
                </Link>
              </div>
            </div>

            <Link to="/inversores" className="hover:text-blue-600 transition-colors">
              Inversores
            </Link>

            <div className="relative group">
              <button className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                Portafolio
                <ChevronDown className="w-4 h-4" />
              </button>
              <div className="absolute top-full left-0 mt-2 w-56 bg-white border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                <Link
                  to="/portafolio/startups"
                  className="block px-4 py-2 hover:bg-gray-50"
                >
                  Startups
                </Link>
                <Link
                  to="/portafolio/oportunidades"
                  className="block px-4 py-2 hover:bg-gray-50"
                >
                  Oportunidades de inversión
                </Link>
              </div>
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-2">
              <button
                onClick={() => setStartupsOpen(!startupsOpen)}
                className="flex items-center justify-between px-4 py-2 hover:bg-gray-50"
              >
                Startups
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    startupsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {startupsOpen && (
                <div className="pl-4 flex flex-col">
                  <Link
                    to="/startups/aplicar"
                    className="px-4 py-2 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Aplicar
                  </Link>
                  <Link
                    to="/startups/proceso"
                    className="px-4 py-2 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Proceso
                  </Link>
                  <Link
                    to="/startups/criterios"
                    className="px-4 py-2 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Criterios
                  </Link>
                </div>
              )}

              <Link
                to="/inversores"
                className="px-4 py-2 hover:bg-gray-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                Inversores
              </Link>

              <button
                onClick={() => setPortfolioOpen(!portfolioOpen)}
                className="flex items-center justify-between px-4 py-2 hover:bg-gray-50"
              >
                Portafolio
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    portfolioOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {portfolioOpen && (
                <div className="pl-4 flex flex-col">
                  <Link
                    to="/portafolio/startups"
                    className="px-4 py-2 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Startups
                  </Link>
                  <Link
                    to="/portafolio/oportunidades"
                    className="px-4 py-2 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Oportunidades de inversión
                  </Link>
                </div>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
