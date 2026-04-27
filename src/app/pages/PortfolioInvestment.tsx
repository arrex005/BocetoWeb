import { useState } from "react";
import { TrendingUp, DollarSign, Calendar, ExternalLink, User } from "lucide-react";

interface Founder {
  name: string;
  role: string;
}

interface InvestmentOpportunity {
  id: string;
  name: string;
  founders: Founder[];
  ceo: Founder;
  website: string;
  description: string;
  seeking: string;
  valuation: string;
  stage: string;
  logo: string;
}

export function PortfolioInvestment() {
  const [selectedProfile, setSelectedProfile] = useState<{
    [key: string]: "ceo" | "founder1" | "founder2";
  }>({});

  const opportunities: InvestmentOpportunity[] = [
    {
      id: "1",
      name: "DataSense",
      founders: [
        { name: "Roberto Silva", role: "CTO" },
        { name: "Patricia Moreno", role: "COO" },
      ],
      ceo: { name: "Javier Navarro", role: "CEO" },
      website: "https://datasense.example.com",
      description:
        "Plataforma de análisis predictivo que ayuda a empresas a tomar decisiones basadas en datos en tiempo real",
      seeking: "€500,000",
      valuation: "€3M",
      stage: "Serie A",
      logo: "📊",
    },
    {
      id: "2",
      name: "EduTech Pro",
      founders: [
        { name: "Sofía Ramírez", role: "CPO" },
        { name: "Diego Castro", role: "CTO" },
      ],
      ceo: { name: "Elena Vega", role: "CEO" },
      website: "https://edutech.example.com",
      description:
        "Plataforma educativa con IA que personaliza el aprendizaje para estudiantes universitarios",
      seeking: "€750,000",
      valuation: "€4.5M",
      stage: "Serie A",
      logo: "🎓",
    },
  ];

  const getDisplayedProfile = (opportunity: InvestmentOpportunity) => {
    const selection = selectedProfile[opportunity.id] || "ceo";
    if (selection === "ceo") return opportunity.ceo;
    if (selection === "founder1") return opportunity.founders[0];
    return opportunity.founders[1] || opportunity.founders[0];
  };

  const getOtherFounders = (opportunity: InvestmentOpportunity) => {
    const selection = selectedProfile[opportunity.id] || "ceo";
    const displayed = getDisplayedProfile(opportunity);
    const all = [opportunity.ceo, ...opportunity.founders];
    return all.filter((f) => f.name !== displayed.name);
  };

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl mb-6">Oportunidades de inversión</h1>
          <p className="text-xl text-gray-600">
            Startups de nuestro portafolio que están levantando capital
          </p>
        </div>

        <div className="space-y-8">
          {opportunities.map((opportunity) => (
            <div
              key={opportunity.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
            >
              <div className="grid md:grid-cols-3">
                <div className="p-8 bg-gradient-to-br from-blue-600 to-blue-800 text-white flex flex-col items-center justify-center">
                  <div className="text-7xl mb-4">{opportunity.logo}</div>
                  <h3 className="text-3xl text-center">{opportunity.name}</h3>
                </div>

                <div className="md:col-span-2 p-8">
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {opportunity.description}
                  </p>

                  <div className="grid sm:grid-cols-3 gap-4 mb-6">
                    <div className="bg-green-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 text-green-600 mb-1">
                        <DollarSign className="w-5 h-5" />
                        <span className="font-semibold text-sm">
                          Buscando
                        </span>
                      </div>
                      <p className="text-xl font-bold text-gray-800">
                        {opportunity.seeking}
                      </p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 text-purple-600 mb-1">
                        <TrendingUp className="w-5 h-5" />
                        <span className="font-semibold text-sm">
                          Valoración
                        </span>
                      </div>
                      <p className="text-xl font-bold text-gray-800">
                        {opportunity.valuation}
                      </p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4">
                      <div className="flex items-center gap-2 text-blue-600 mb-1">
                        <Calendar className="w-5 h-5" />
                        <span className="font-semibold text-sm">Etapa</span>
                      </div>
                      <p className="text-xl font-bold text-gray-800">
                        {opportunity.stage}
                      </p>
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm mb-2 font-medium text-gray-700">
                      Perfil destacado:
                    </label>
                    <select
                      value={selectedProfile[opportunity.id] || "ceo"}
                      onChange={(e) =>
                        setSelectedProfile({
                          ...selectedProfile,
                          [opportunity.id]: e.target.value as any,
                        })
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="ceo">
                        {opportunity.ceo.name} (CEO)
                      </option>
                      {opportunity.founders.map((founder, idx) => (
                        <option key={idx} value={`founder${idx + 1}`}>
                          {founder.name} ({founder.role})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="bg-blue-50 rounded-lg p-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xl">
                        {getDisplayedProfile(opportunity).name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-semibold text-lg">
                          {getDisplayedProfile(opportunity).name}
                        </p>
                        <p className="text-gray-600">
                          {getDisplayedProfile(opportunity).role}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Equipo fundador:
                    </p>
                    <div className="space-y-2">
                      {getOtherFounders(opportunity).map((founder, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-2 text-gray-600"
                        >
                          <User className="w-4 h-4" />
                          <span>
                            {founder.name} - {founder.role}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={opportunity.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 flex-1 border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                    >
                      Visitar web
                      <ExternalLink className="w-5 h-5" />
                    </a>
                    <a
                      href="/inversores"
                      className="flex items-center justify-center gap-2 flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                      <DollarSign className="w-5 h-5" />
                      Quiero invertir
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
