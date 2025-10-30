'use client'

import { ChevronDown } from 'react-feather'

export default function HeroSection() {
  const whatsappLink = "https://wa.me/5592993797745?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20comunidade"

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

  return (
    <section id="inicio" className="relative h-screen flex items-center overflow-hidden pt-24 md:pt-28">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/80 z-10"></div>
      <div className="absolute inset-0 bg-[url('https://static.photos/legal/1200x630/1')] bg-cover bg-center opacity-20"></div>
      
      <div className="container mx-auto px-6 relative z-20">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Ecossistema de crescimento <span className="text-primary">real</span> para advogados
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-gray-300">
            Conteúdo, comunidade e prática pra quem vive a advocacia todos os dias.
          </p>
          <p className="text-2xl md:text-3xl font-bold text-primary mb-10 animate-pulse">
            A advocacia real tá on.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary hover:bg-primary/90 text-darker font-bold py-4 px-10 rounded-full transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              Fazer parte da comunidade
            </a>
            <a
              href="#sobre"
              onClick={(e) => handleSmoothScroll(e, '#sobre')}
              className="border-2 border-white/30 hover:border-primary hover:text-primary text-white font-bold py-4 px-10 rounded-full transition-all backdrop-blur-sm"
            >
              Saiba mais
            </a>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <ChevronDown className="text-white w-8 h-8" />
      </div>
    </section>
  )
}

