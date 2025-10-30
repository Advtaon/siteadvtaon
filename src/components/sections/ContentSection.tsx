'use client'

import { FileText, Video, Bell, Users, ArrowRight } from 'react-feather'

export default function ContentSection() {
  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault()
    const target = document.querySelector(targetId)
    if (target) {
      const targetPosition = (target as HTMLElement).offsetTop - 100
      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth'
      })
    }
  }

  const contentTypes = [
    {
      icon: FileText,
      title: 'Artigos',
      description: 'Conteúdo prático sobre gestão, marketing e advocacia moderna'
    },
    {
      icon: Video,
      title: 'Vídeos',
      description: 'Lives, tutoriais e conversas sobre o dia a dia da advocacia'
    },
    {
      icon: Bell,
      title: 'Drops',
      description: 'Insights rápidos e direto ao ponto no seu feed'
    },
    {
      icon: Users,
      title: 'Workshops',
      description: 'Eventos ao vivo para desenvolvimento prático'
    }
  ]

  return (
    <section id="conteudo" className="py-20 bg-dark">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Conteúdo que inspira e ensina <span className="text-primary">sem romantizar a advocacia.</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Materiais práticos, insights reais e aprendizado constante para quem quer crescer de verdade
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {contentTypes.map((content, index) => {
            const IconComponent = content.icon
            return (
              <div key={index} className="bg-darker p-6 rounded-xl border border-white/10 hover:border-primary/50 transition-all group">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all">
                  <IconComponent className="text-primary" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-2">{content.title}</h3>
                <p className="text-gray-400 text-sm">{content.description}</p>
              </div>
            )
          })}
        </div>
        
        <div className="text-center">
          <a
            href="#conteudo"
            onClick={(e) => handleSmoothScroll(e, '#conteudo')}
            className="inline-flex items-center bg-primary hover:bg-primary/90 text-darker font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105"
          >
            Explorar conteúdos
            <ArrowRight className="ml-2" size={18} />
          </a>
        </div>
      </div>
    </section>
  )
}

