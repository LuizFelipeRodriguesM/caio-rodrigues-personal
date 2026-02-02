import Image from "next/image"
import Link from "next/link"
import { MessageCircle, Award, GraduationCap, Dumbbell, Users, Target, CheckCircle, Star } from "lucide-react"

export const metadata = {
  title: "Caio Rodrigues - Personal Trainer | ABC Paulista",
  description:
    "Personal trainer formado em Educação Física pela Metodista, especialista em musculação. Ex-jogador profissional. Atendimento personalizado no ABC.",
}

export default function CaioPage() {
  return (
    <main className="bg-white">
      {/* Hero Section - Photo Background */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 bg-black">
          <Image
            src="/foto-caio.png"
            alt="Caio Rodrigues Personal Trainer"
            fill
            className="object-cover object-top opacity-50"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/40" />
        </div>

        {/* Content - Centered */}
        <div className="relative z-10 px-6 py-20 text-center">
          <div className="mx-auto max-w-4xl">
            {/* Main Title with Mixed Fonts */}
            <h1 className="mb-6 leading-[1.05] text-white">
              <span className="block font-playfair text-5xl font-medium italic md:text-7xl">
                Transforme
              </span>
              <span className="block text-4xl font-bold md:text-6xl">
                seu corpo com
              </span>
              <span className="block font-playfair text-5xl font-medium italic md:text-7xl">
                resultados reais
              </span>
            </h1>

            <p className="mb-10 text-lg leading-relaxed text-white/90 md:text-xl">
              Graduado em Educação Física pela Metodista
              <br className="hidden md:block" />
              Ex-jogador profissional · 2 Pós-graduações em Musculação
            </p>

            {/* CTA Button */}
            <Link
              href="https://wa.me/5511999999999"
              target="_blank"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-base font-light text-black shadow-2xl transition-transform hover:scale-105"
            >
              <MessageCircle className="h-5 w-5" />
              Agendar Avaliação Gratuita
            </Link>
          </div>
        </div>
      </section>

      {/* Sobre Section */}
      <section id="sobre" className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-black md:text-5xl">
              Caio Henrique Rodrigues
            </h2>
            <p className="text-xl text-black/60">
              Personal Trainer · 23 anos · ABC Paulista
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-2xl border border-black/10 bg-white p-6 text-center shadow-sm">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#5B8CE3]/10">
                <GraduationCap className="h-8 w-8 text-[#5B8CE3]" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-black">
                Formação Acadêmica
              </h3>
              <p className="text-black/60">
                Graduação em Ed. Física (Metodista) + 2 Pós-graduações em
                Musculação
              </p>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-6 text-center shadow-sm">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#5B8CE3]/10">
                <Award className="h-8 w-8 text-[#5B8CE3]" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-black">
                Experiência Profissional
              </h3>
              <p className="text-black/60">
                Ex-atleta profissional. Joguei a Copinha (Copa São Paulo Sub-20)
              </p>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-6 text-center shadow-sm">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#5B8CE3]/10">
                <Dumbbell className="h-8 w-8 text-[#5B8CE3]" />
              </div>
              <h3 className="mb-2 text-lg font-bold text-black">
                Metodologia
              </h3>
              <p className="text-black/60">
                Treinos personalizados baseados em ciência e experiência
                esportiva
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Serviços Section */}
      <section className="bg-black px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-white md:text-5xl">
              Serviços
            </h2>
            <p className="text-xl text-white/60">
              Treinos personalizados para seus objetivos
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {[
              {
                title: "Personal Training Presencial",
                description:
                  "Treinos individuais com acompanhamento completo. Foco total em você e seus resultados.",
                features: [
                  "Avaliação física completa",
                  "Treino personalizado",
                  "Acompanhamento nutricional",
                  "Suporte via WhatsApp",
                ],
              },
              {
                title: "Consultoria Online",
                description:
                  "Treine onde estiver com planejamento profissional e acompanhamento constante.",
                features: [
                  "Treino adaptado ao seu espaço",
                  "Vídeos explicativos",
                  "Ajustes semanais",
                  "Grupo de alunos",
                ],
              },
            ].map((service) => (
              <div
                key={service.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-8"
              >
                <h3 className="mb-3 text-2xl font-bold text-white">
                  {service.title}
                </h3>
                <p className="mb-6 text-white/70">{service.description}</p>
                <ul className="space-y-3">
                  {service.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-white/80"
                    >
                      <CheckCircle className="h-5 w-5 shrink-0 text-[#5B8CE3]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-playfair text-4xl font-medium italic text-black md:text-5xl">
              Investimento
            </h2>
            <p className="text-xl text-black/60">
              Planos flexíveis que se adaptam à sua rotina
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: "Mensal",
                description: "Ideal para começar",
                sessions: "3x por semana",
                price: "R$ 800",
                period: "/mês",
                features: [
                  "12 sessões mensais",
                  "Avaliação física",
                  "Plano de treino personalizado",
                  "Suporte via WhatsApp",
                ],
                highlighted: false,
              },
              {
                name: "Trimestral",
                description: "Melhor custo-benefício",
                sessions: "3x por semana",
                price: "R$ 700",
                period: "/mês",
                features: [
                  "36 sessões (3 meses)",
                  "Avaliação física completa",
                  "Plano de treino + ajustes",
                  "Acompanhamento nutricional",
                  "Suporte prioritário",
                ],
                highlighted: true,
              },
              {
                name: "Online",
                description: "Treine de qualquer lugar",
                sessions: "Programa completo",
                price: "R$ 250",
                period: "/mês",
                features: [
                  "Treino personalizado",
                  "Vídeos explicativos",
                  "Ajustes semanais",
                  "Grupo exclusivo de alunos",
                  "Suporte diário",
                ],
                highlighted: false,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border p-8 ${
                  plan.highlighted
                    ? "border-[#5B8CE3] bg-[#5B8CE3]/5 shadow-lg"
                    : "border-black/10 bg-white"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="rounded-full bg-[#5B8CE3] px-4 py-1 text-sm font-semibold text-white">
                      Mais Popular
                    </span>
                  </div>
                )}

                <div className="mb-6 text-center">
                  <h3 className="mb-2 text-2xl font-bold text-black">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-black/60">{plan.description}</p>
                  <p className="mt-2 text-sm font-semibold text-[#5B8CE3]">
                    {plan.sessions}
                  </p>
                </div>

                <div className="mb-6 text-center">
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-black">
                      {plan.price}
                    </span>
                    <span className="ml-1 text-black/60">{plan.period}</span>
                  </div>
                </div>

                <ul className="mb-8 space-y-3">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm text-black/70"
                    >
                      <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#5B8CE3]" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="https://wa.me/5511999999999"
                  target="_blank"
                  className={`block w-full rounded-lg py-2.5 text-center text-sm font-semibold transition-all ${
                    plan.highlighted
                      ? "bg-[#5B8CE3] text-white hover:bg-[#5B8CE3]/90"
                      : "border border-black/20 bg-white text-black hover:bg-black/5"
                  }`}
                >
                  Começar Agora
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-black/60">
            * Valores sujeitos a alteração. Entre em contato para planos customizados.
          </p>
        </div>
      </section>

      {/* Diferenciais Section */}
      <section className="bg-[#5B8CE3] px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-poppins text-4xl font-bold text-white md:text-5xl" style={{ fontFamily: 'var(--font-poppins), sans-serif', fontStyle: 'normal' }}>
              Por que treinar comigo?
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Target,
                title: "Foco em Resultados",
                description: "Metodologia comprovada para atingir seus objetivos",
              },
              {
                icon: Users,
                title: "Atendimento Humanizado",
                description: "Você não é só mais um aluno, é meu parceiro",
              },
              {
                icon: Dumbbell,
                title: "Experiência Prática",
                description: "Atleta profissional sabe o que funciona",
              },
              {
                icon: GraduationCap,
                title: "Embasamento Científico",
                description: "Treinos baseados nas últimas evidências",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
                  <item.icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="mb-2 font-bold text-white" style={{ fontFamily: 'var(--font-poppins), sans-serif', fontStyle: 'normal' }}>{item.title}</h3>
                <p className="text-sm text-white/80">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-4xl font-bold text-black md:text-5xl">
              O que os alunos dizem
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                name: "Maria Silva",
                text: "Perdi 15kg em 6 meses! O Caio é muito atencioso e sabe motivar nos dias difíceis.",
                rating: 5,
              },
              {
                name: "João Santos",
                text: "Melhor investimento que já fiz. Treinos personalizados e resultados incríveis!",
                rating: 5,
              },
              {
                name: "Ana Costa",
                text: "Profissional extremamente capacitado. Conhecimento técnico e muita dedicação.",
                rating: 5,
              },
            ].map((testimonial) => (
              <div
                key={testimonial.name}
                className="rounded-2xl border border-black/10 bg-white p-6"
              >
                <div className="mb-4 flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="mb-4 text-black/70">{testimonial.text}</p>
                <p className="font-semibold text-black">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section className="bg-[#5B8CE3] px-6 py-20">
        <div className="mx-auto max-w-4xl text-center text-white">
          <h2 className="mb-4 text-4xl font-bold md:text-5xl">
            Pronto para começar sua transformação?
          </h2>
          <p className="mb-8 text-xl text-white/90">
            Agende sua avaliação gratuita e vamos traçar o melhor plano para você
          </p>

          <Link
            href="https://wa.me/5511999999999"
            target="_blank"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-base font-semibold text-[#5B8CE3] shadow-xl transition-transform hover:scale-105"
          >
            <MessageCircle className="h-5 w-5" />
            Falar com Caio no WhatsApp
          </Link>

          <p className="mt-6 text-white/80">
            📍 Atendimento no ABC Paulista
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 bg-white px-6 py-8">
        <div className="mx-auto max-w-6xl text-center text-sm text-black/60">
          <p>
            © 2024 Caio Rodrigues Personal Trainer. Todos os direitos
            reservados.
          </p>
        </div>
      </footer>
    </main>
  )
}
