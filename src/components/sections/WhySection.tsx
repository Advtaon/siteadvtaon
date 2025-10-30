'use client'

import { Users, BookOpen, TrendingUp, MessageCircle, Calendar, Zap } from 'react-feather'

export default function WhySection() {
  const benefits = [
    {
      icon: Users,
      title: 'Networking Real',
      description: 'Conecte-se com advogados que compartilham seus desafios e objetivos. Crie parcerias estratégicas e expanda sua rede profissional de forma genuína.'
    },
    {
      icon: BookOpen,
      title: 'Conteúdo Prático',
      description: 'Acesso a materiais que realmente fazem diferença: gestão, marketing jurídico, produtividade e estratégias testadas na prática do dia a dia.'
    },
    {
      icon: TrendingUp,
      title: 'Crescimento Sustentável',
      description: 'Estratégias comprovadas para escalar seu escritório ou carreira sem quebrar a cabeça. Metodologias práticas que geram resultados reais.'
    },
    {
      icon: MessageCircle,
      title: 'Suporte Contínuo',
      description: 'Ambiente de apoio mútuo onde suas dúvidas são respondidas por quem já passou pela mesma situação. Ninguém cresce sozinho.'
    },
    {
      icon: Calendar,
      title: 'Eventos Exclusivos',
      description: 'Workshops, lives e encontros para desenvolvimento prático e networking presencial. Eventos que realmente agregam valor à sua jornada.'
    },
    {
      icon: Zap,
      title: 'Conteúdo Sem Romantizar',
      description: 'Falamos da advocacia real: desafios, soluções práticas e o que realmente funciona. Sem promessas vazias, só conteúdo que faz diferença.'
    }
  ]

  return (
    <section id="porque" className="py-20 bg-gradient-to-b from-dark to-darker">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Por que fazer <span className="text-primary">parte?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Benefícios reais para quem quer crescer na advocacia moderna
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const IconComponent = benefit.icon
            return (
              <div key={index} className="bg-dark/50 backdrop-blur-sm p-8 rounded-xl border border-white/10 hover:border-primary/50 transition-all group">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all">
                  <IconComponent className="text-primary" size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
                <p className="text-gray-300 leading-relaxed">{benefit.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

