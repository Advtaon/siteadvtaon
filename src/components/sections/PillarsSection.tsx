'use client'

import { TrendingUp, Link as LinkIcon, BookOpen, Zap } from 'react-feather'

export default function PillarsSection() {
  const pillars = [
    {
      icon: TrendingUp,
      title: 'Crescimento',
      subtitle: '(Evoluir)',
      description: 'Avance com propósito e prática.'
    },
    {
      icon: LinkIcon,
      title: 'Conexão',
      subtitle: '(Pertencer)',
      description: 'Construa relações reais na advocacia moderna.'
    },
    {
      icon: BookOpen,
      title: 'Conteúdo Real',
      subtitle: '(Verdade)',
      description: 'O que você vive na rotina, a gente fala aqui.'
    },
    {
      icon: Zap,
      title: 'Modernidade',
      subtitle: '(Inovação)',
      description: 'A advocacia que se adapta e se reinventa.'
    }
  ]

  return (
    <section id="pilares" className="py-20 bg-darker">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Os <span className="text-primary">4 pilares</span> do nosso ecossistema
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Tudo o que fazemos gira em torno desses conceitos fundamentais para o crescimento do advogado moderno
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pilar, index) => {
            const IconComponent = pilar.icon
            return (
              <div key={index} className="bg-dark p-8 rounded-xl border border-white/10 hover:border-primary/50 transition-all group cursor-pointer">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-all">
                  <IconComponent className="text-primary" size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-2">{pilar.title}</h3>
                <p className="text-sm text-gray-400 mb-3 italic">{pilar.subtitle}</p>
                <p className="text-gray-300">{pilar.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

