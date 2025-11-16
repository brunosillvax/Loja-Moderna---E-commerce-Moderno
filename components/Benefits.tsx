import { Shield, Truck, CreditCard, Headphones } from "lucide-react";

const benefits = [
  {
    icon: Shield,
    title: "Compra 100% Segura",
    description: "Seus dados protegidos com segurança máxima",
  },
  {
    icon: Truck,
    title: "Entrega Rápida",
    description: "Receba seus produtos em tempo recorde",
  },
  {
    icon: CreditCard,
    title: "Parcelamento no PIX",
    description: "Pague em até 12x sem juros",
  },
  {
    icon: Headphones,
    title: "Suporte 24/7",
    description: "Atendimento sempre disponível para você",
  },
];

export default function Benefits() {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center p-8 rounded-xl bg-white border border-gray-200 shadow-modern hover:shadow-modern-lg transition-all duration-300 hover:-translate-y-2 group animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="gradient-premium p-4 rounded-full mb-5 shadow-modern-lg group-hover:shadow-modern-xl group-hover:scale-110 transition-all duration-300">
                <benefit.icon className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-primary-900 group-hover:text-primary-800 transition-colors">{benefit.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
