import { FileText, Mail } from "lucide-react";

export function StartupApply() {
  const questions = [
    "¿Qué problema o necesidad quieres abordar?",
    "¿Quién tiene este problema o necesidad?",
    "¿Cuándo tiene ese problema o necesidad?",
    "¿Qué tan grande es ese problema o necesidad?",
    "¿Qué alternativas utiliza actualmente?",
    "¿Cuál es tu propuesta de solución?",
    "¿Por qué tu propuesta de solución es mejor?",
    "¿Cuánta gente tiene ese problema o necesidad?",
    "¿Cuántos de estos creen que tu propuesta es mejor?",
    "¿Por qué lo creerán?",
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl mb-6">
            ¿Tu startup tiene potencial de crecimiento?
          </h1>
          <p className="text-xl text-gray-600">
            Si piensas que podemos ayudarte a desarrollar tu idea, responde estas
            preguntas y envía un PDF al correo{" "}
            <a
              href="mailto:info@degreestartups.com"
              className="text-blue-600 hover:underline"
            >
              info@degreestartups.com
            </a>
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
          <div className="flex items-start gap-3 mb-6">
            <FileText className="w-6 h-6 text-blue-600 mt-1" />
            <div>
              <h2 className="text-2xl mb-2">Preguntas a responder</h2>
              <p className="text-gray-600">
                Tómate tu tiempo para responder cada pregunta de manera detallada
              </p>
            </div>
          </div>

          <ol className="space-y-4">
            {questions.map((question, index) => (
              <li key={index} className="flex gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                  {index + 1}
                </span>
                <span className="pt-1">{question}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="bg-blue-50 rounded-xl p-8 border-2 border-blue-200">
          <div className="flex items-start gap-3">
            <Mail className="w-6 h-6 text-blue-600 mt-1" />
            <div>
              <h3 className="text-xl mb-2">Envía tu aplicación</h3>
              <p className="text-gray-700 mb-4">
                Una vez que hayas respondido todas las preguntas en un documento
                PDF, envíalo a:
              </p>
              <a
                href="mailto:info@degreestartups.com"
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                <Mail className="w-5 h-5" />
                info@degreestartups.com
              </a>
              <p className="text-sm text-gray-600 mt-4">
                Revisaremos tu aplicación y nos pondremos en contacto contigo lo
                antes posible
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
