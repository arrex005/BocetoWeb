import { ExternalLink, Calendar, FileText } from "lucide-react";

export function Press() {
  const pressReleases = [
    {
      title: "Degree Startups anuncia nueva ronda de inversión de €5M",
      date: "15 de marzo, 2026",
      excerpt:
        "La firma de venture capital amplía su capacidad para apoyar startups en fase temprana en el mercado español y latinoamericano.",
      link: "#",
    },
    {
      title: "TechFlow, del portafolio de Degree, cierra Serie A de €3M",
      date: "2 de febrero, 2026",
      excerpt:
        "La startup de automatización empresarial logra una valoración de €15M liderada por inversores internacionales.",
      link: "#",
    },
    {
      title: "Degree Startups lanza programa de mentoría para fundadores",
      date: "20 de enero, 2026",
      excerpt:
        "Nuevo programa conecta emprendedores con ejecutivos senior de empresas tecnológicas líderes.",
      link: "#",
    },
  ];

  const mediaKit = [
    { name: "Logo oficial (PNG)", size: "245 KB" },
    { name: "Información corporativa", size: "128 KB" },
    { name: "Fotografías del equipo", size: "2.4 MB" },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl mb-6">Sala de Prensa</h1>
          <p className="text-xl text-gray-600">
            Últimas noticias y recursos para medios
          </p>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl mb-8">Comunicados de prensa</h2>
          <div className="space-y-6">
            {pressReleases.map((release, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <div className="flex items-start gap-4 mb-3">
                  <Calendar className="w-5 h-5 text-blue-600 mt-1" />
                  <span className="text-sm text-gray-600">{release.date}</span>
                </div>
                <h3 className="text-2xl mb-3">{release.title}</h3>
                <p className="text-gray-600 mb-4">{release.excerpt}</p>
                <a
                  href={release.link}
                  className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700"
                >
                  Leer más
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl mb-8">Kit de prensa</h2>
          <div className="bg-white rounded-xl shadow-lg p-8">
            <p className="text-gray-600 mb-6">
              Descarga recursos oficiales de Degree Startups para uso en medios
              de comunicación
            </p>
            <div className="space-y-3">
              {mediaKit.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-600">{item.size}</p>
                    </div>
                  </div>
                  <button className="text-blue-600 font-semibold hover:text-blue-700">
                    Descargar
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-blue-50 rounded-xl p-8 text-center">
          <h3 className="text-2xl mb-4">Contacto de prensa</h3>
          <p className="text-gray-700 mb-6">
            Para consultas de medios y solicitudes de entrevistas
          </p>
          <a
            href="mailto:prensa@degreestartups.com"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
          >
            <FileText className="w-5 h-5" />
            prensa@degreestartups.com
          </a>
        </div>
      </div>
    </div>
  );
}
