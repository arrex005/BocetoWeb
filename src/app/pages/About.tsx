import { Target, Lightbulb, Rocket } from "lucide-react";

export function About() {
  return (
    <div className="py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl mb-6">Nuestro Modelo</h1>
          <p className="text-xl text-gray-600">
            Un enfoque único para impulsar startups con potencial de alto
            crecimiento
          </p>
        </div>

        <div className="prose prose-lg max-w-none mb-16">
          <p className="text-xl text-gray-700 leading-relaxed">
            En Degree Startups creemos que las mejores ideas merecen las mejores
            oportunidades. Nuestro modelo combina inversión inteligente, mentoría
            estratégica y acceso a una red de expertos para transformar startups
            prometedoras en líderes de mercado.
          </p>
        </div>

        <div className="space-y-12 mb-16">
          <div className="flex gap-6 items-start">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Target className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl mb-3">Selección rigurosa</h3>
              <p className="text-gray-600 leading-relaxed">
                Evaluamos cuidadosamente cada startup según criterios estrictos de
                viabilidad, escalabilidad e innovación. Solo trabajamos con
                proyectos en los que confiamos plenamente.
              </p>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Lightbulb className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl mb-3">Mentoría activa</h3>
              <p className="text-gray-600 leading-relaxed">
                Proporcionamos orientación estratégica continua en áreas clave como
                desarrollo de producto, go-to-market, operaciones y fundraising.
                Nuestro equipo trabaja codo a codo con los fundadores.
              </p>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
              <Rocket className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h3 className="text-2xl mb-3">Ecosistema de valor</h3>
              <p className="text-gray-600 leading-relaxed">
                Conectamos a nuestras startups con inversores, clientes
                potenciales, partners estratégicos y talento de primer nivel. La
                red es tan importante como el capital.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-xl p-12 text-center">
          <h2 className="text-3xl mb-4">
            ¿Quieres formar parte de nuestro ecosistema?
          </h2>
          <p className="text-xl text-blue-100 mb-6">
            Ya seas emprendedor o inversor, nos encantaría conectar contigo
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/startups/aplicar"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Aplica tu startup
            </a>
            <a
              href="/inversores"
              className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Invierte con nosotros
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
