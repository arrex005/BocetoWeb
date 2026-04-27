import { Link } from "react-router";
import { ArrowRight, Rocket, TrendingUp, Users } from "lucide-react";

export function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl mb-6">
              Impulsamos el crecimiento de startups innovadoras
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Conectamos emprendedores con inversores para construir el futuro
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/startups/aplicar"
                className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center justify-center gap-2"
              >
                Aplica tu startup
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/inversores"
                className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors inline-flex items-center justify-center gap-2"
              >
                Quiero invertir
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl text-center mb-16">¿Por qué Degree Startups?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Rocket className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-3">Aceleración de crecimiento</h3>
              <p className="text-gray-600">
                Ayudamos a startups con potencial a escalar rápidamente con
                recursos y mentoría
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-3">Oportunidades de inversión</h3>
              <p className="text-gray-600">
                Acceso exclusivo a startups prometedoras con alto potencial de
                retorno
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-3">Ecosistema colaborativo</h3>
              <p className="text-gray-600">
                Red de emprendedores, inversores y expertos trabajando juntos
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gray-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl mb-6">¿Listo para dar el siguiente paso?</h2>
            <p className="text-xl text-gray-600 mb-8">
              Ya seas emprendedor o inversor, tenemos las herramientas para tu
              éxito
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/portafolio/startups"
                className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Ver portafolio
              </Link>
              <Link
                to="/nosotros"
                className="bg-white border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
              >
                Conoce más
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
