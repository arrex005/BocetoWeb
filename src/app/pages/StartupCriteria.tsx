import { Target, Users, TrendingUp, Lightbulb, Shield, Globe } from "lucide-react";

export function StartupCriteria() {
  const criteria = [
    {
      icon: Target,
      title: "Problema claro y relevante",
      description:
        "Debe resolver un problema real y significativo para un mercado específico",
    },
    {
      icon: Users,
      title: "Equipo comprometido",
      description:
        "Fundadores apasionados, con habilidades complementarias y dedicación completa",
    },
    {
      icon: TrendingUp,
      title: "Potencial de escalabilidad",
      description:
        "Modelo de negocio capaz de crecer exponencialmente con recursos adecuados",
    },
    {
      icon: Lightbulb,
      title: "Innovación diferenciadora",
      description:
        "Propuesta de valor única que destaque frente a alternativas existentes",
    },
    {
      icon: Globe,
      title: "Mercado atractivo",
      description:
        "Tamaño de mercado suficiente y oportunidad de capturar cuota significativa",
    },
    {
      icon: Shield,
      title: "Viabilidad técnica y financiera",
      description:
        "Plan realista de ejecución con métricas y proyecciones fundamentadas",
    },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl mb-6">Criterios de selección</h1>
          <p className="text-xl text-gray-600">
            Evaluamos cada startup según estos criterios fundamentales para
            asegurar el éxito mutuo
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {criteria.map((criterion, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <criterion.icon className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl mb-3">{criterion.title}</h3>
              <p className="text-gray-600">{criterion.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-800 text-white rounded-xl p-8 md:p-12">
          <h2 className="text-3xl mb-4">¿Tu startup cumple estos criterios?</h2>
          <p className="text-xl text-blue-100 mb-6">
            Si crees que tu proyecto tiene el potencial que buscamos, nos
            encantaría conocerte
          </p>
          <a
            href="/startups/aplicar"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Aplica ahora
          </a>
        </div>
      </div>
    </div>
  );
}
