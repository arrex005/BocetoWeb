import { Linkedin, Mail } from "lucide-react";

export function Team() {
  const team = [
    {
      name: "Alberto Romero",
      role: "Managing Partner",
      bio: "15 años de experiencia en venture capital y emprendimiento tecnológico",
      linkedin: "#",
      email: "alberto@degreestartups.com",
    },
    {
      name: "Claudia Mendoza",
      role: "Investment Director",
      bio: "Experta en análisis financiero y due diligence con MBA de IESE",
      linkedin: "#",
      email: "claudia@degreestartups.com",
    },
    {
      name: "Fernando Ríos",
      role: "Head of Portfolio",
      bio: "Ex-fundador de 3 startups exitosas, mentor de programas de aceleración",
      linkedin: "#",
      email: "fernando@degreestartups.com",
    },
    {
      name: "Mónica Herrera",
      role: "Operations Manager",
      bio: "Especialista en operaciones y escalamiento de startups en fase temprana",
      linkedin: "#",
      email: "monica@degreestartups.com",
    },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl mb-6">Nuestro Equipo</h1>
          <p className="text-xl text-gray-600">
            Profesionales apasionados por impulsar el éxito de emprendedores
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                  {member.name.charAt(0)}
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {member.bio}
                  </p>
                  <div className="flex gap-3">
                    <a
                      href={member.linkedin}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                      LinkedIn
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition-colors"
                    >
                      <Mail className="w-5 h-5" />
                      Email
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-blue-50 rounded-xl p-12 text-center">
          <h2 className="text-3xl mb-4">¿Quieres unirte al equipo?</h2>
          <p className="text-lg text-gray-700 mb-6">
            Estamos siempre buscando talento excepcional que comparta nuestra
            visión
          </p>
          <a
            href="/contacto"
            className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            Envíanos tu CV
          </a>
        </div>
      </div>
    </div>
  );
}
