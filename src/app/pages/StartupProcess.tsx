import { CheckCircle } from "lucide-react";

export function StartupProcess() {
  const steps = [
    {
      title: "Aplicación",
      description:
        "Completa el cuestionario y envíanos tu propuesta de startup",
    },
    {
      title: "Evaluación inicial",
      description:
        "Nuestro equipo revisa tu aplicación y el potencial de tu idea",
    },
    {
      title: "Entrevista",
      description:
        "Si tu proyecto es seleccionado, tendremos una reunión para conocerte mejor",
    },
    {
      title: "Due diligence",
      description:
        "Analizamos en profundidad tu modelo de negocio, mercado y equipo",
    },
    {
      title: "Decisión",
      description:
        "Te comunicamos si serás parte del ecosistema Degree Startups",
    },
    {
      title: "Onboarding",
      description:
        "Comenzamos a trabajar juntos en el crecimiento de tu startup",
    },
  ];

  return (
    <div className="py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl mb-6">Proceso de selección</h1>
          <p className="text-xl text-gray-600">
            Un camino transparente desde tu aplicación hasta formar parte de
            nuestro ecosistema
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-6">
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl">
                  {index + 1}
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 h-16 bg-blue-200 mx-auto mt-4" />
                )}
              </div>
              <div className="pb-8">
                <h3 className="text-2xl mb-2">{step.title}</h3>
                <p className="text-gray-600 text-lg">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-green-50 rounded-xl p-8 border-2 border-green-200">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
            <div>
              <h3 className="text-xl mb-2">Tiempo estimado</h3>
              <p className="text-gray-700">
                El proceso completo desde la aplicación hasta la decisión final
                suele tomar entre 4 y 6 semanas. Te mantendremos informado en
                cada etapa del proceso.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
