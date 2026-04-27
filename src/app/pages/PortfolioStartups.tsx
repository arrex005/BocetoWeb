import { useState } from "react";
import { ExternalLink, User } from "lucide-react";

interface Founder {
  name: string;
  role: string;
}

interface Startup {
  id: string;
  name: string;
  founders: Founder[];
  ceo: Founder;
  website: string;
  description: string;
  logo: string;
}

export function PortfolioStartups() {
  const [selectedProfile, setSelectedProfile] = useState<{
    [key: string]: "ceo" | "founder1" | "founder2";
  }>({});

  const startups: Startup[] = [
    {
      id: "1",
      name: "TechFlow",
      founders: [
        { name: "María González", role: "CTO" },
        { name: "Carlos Ruiz", role: "CMO" },
      ],
      ceo: { name: "Ana Martínez", role: "CEO" },
      website: "https://techflow.example.com",
      description:
        "Plataforma SaaS que automatiza procesos de gestión empresarial mediante inteligencia artificial",
      logo: "🚀",
    },
    {
      id: "2",
      name: "GreenEnergy",
      founders: [
        { name: "Juan Pérez", role: "COO" },
        { name: "Laura Sánchez", role: "CFO" },
      ],
      ceo: { name: "Pedro Torres", role: "CEO" },
      website: "https://greenenergy.example.com",
      description:
        "Soluciones innovadoras para la transición energética sostenible en empresas medianas",
      logo: "⚡",
    },
    {
      id: "3",
      name: "HealthConnect",
      founders: [
        { name: "Carmen López", role: "CPO" },
        { name: "Miguel Ángel Díaz", role: "CTO" },
      ],
      ceo: { name: "Isabel Fernández", role: "CEO" },
      website: "https://healthconnect.example.com",
      description:
        "Plataforma digital que conecta pacientes con profesionales de la salud de forma eficiente",
      logo: "🏥",
    },
  ];

  const getDisplayedProfile = (startup: Startup) => {
    const selection = selectedProfile[startup.id] || "ceo";
    if (selection === "ceo") return startup.ceo;
    if (selection === "founder1") return startup.founders[0];
    return startup.founders[1] || startup.founders[0];
  };

  const getOtherFounders = (startup: Startup) => {
    const selection = selectedProfile[startup.id] || "ceo";
    const displayed = getDisplayedProfile(startup);
    const all = [startup.ceo, ...startup.founders];
    return all.filter((f) => f.name !== displayed.name);
  };

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl mb-6">Nuestras Startups</h1>
          <p className="text-xl text-gray-600">
            Empresas innovadoras que forman parte del ecosistema Degree Startups
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {startups.map((startup) => (
            <div
              key={startup.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
            >
              <div className="p-6">
                <div className="text-5xl mb-4 text-center">{startup.logo}</div>
                <h3 className="text-2xl mb-3 text-center">{startup.name}</h3>
                <p className="text-gray-600 mb-6 text-sm leading-relaxed">
                  {startup.description}
                </p>

                <div className="mb-4">
                  <label className="block text-sm mb-2 text-gray-700">
                    Perfil destacado:
                  </label>
                  <select
                    value={selectedProfile[startup.id] || "ceo"}
                    onChange={(e) =>
                      setSelectedProfile({
                        ...selectedProfile,
                        [startup.id]: e.target.value as any,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="ceo">{startup.ceo.name} (CEO)</option>
                    {startup.founders.map((founder, idx) => (
                      <option key={idx} value={`founder${idx + 1}`}>
                        {founder.name} ({founder.role})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="bg-blue-50 rounded-lg p-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {getDisplayedProfile(startup).name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold">
                        {getDisplayedProfile(startup).name}
                      </p>
                      <p className="text-sm text-gray-600">
                        {getDisplayedProfile(startup).role}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-medium text-gray-700 mb-2">
                    Equipo fundador:
                  </p>
                  <div className="space-y-2">
                    {getOtherFounders(startup).map((founder, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2 text-sm text-gray-600"
                      >
                        <User className="w-4 h-4" />
                        <span>
                          {founder.name} - {founder.role}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <a
                  href={startup.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-blue-600 text-white px-4 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm"
                >
                  Visitar web
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
