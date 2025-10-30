'use client'

import { ArrowRight } from 'react-feather'

export default function CommunitySection() {
  const whatsappLink = "https://wa.me/5592993797745?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20comunidade"
  // Cache-busting simples para evitar imagem antiga do navegador/CDN
  const communityImage = `https://bfxsuwczyaulusxlbeqo.supabase.co/storage/v1/object/sign/site/BRU01377.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jNDI4ZTBhNC05NjM2LTRiYmYtYjczZS1lMWU0MjUwMjlkNmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzaXRlL0JSVTAxMzc3LmpwZyIsImlhdCI6MTc2MTg1MjgzMywiZXhwIjoxNzkzMzg4ODMzfQ.Tg6rlVa25q6s2HeC1cqJq2tH-dC5Y12Lw9sTEl9YG2A&width=1200&quality=75&resize=cover&_=${Date.now()}`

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

  const stats = [
    { value: '+5K', label: 'Advogados' },
    { value: '100+', label: 'Eventos' },
    { value: '1K+', label: 'Materiais' },
    { value: '24/7', label: 'Conexão' }
  ]

  return (
    <section id="comunidade" className="py-20 bg-gradient-to-b from-darker to-dark">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 order-2 md:order-1">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Aqui, <span className="text-primary">ninguém cresce sozinho.</span>
            </h2>
            <div className="space-y-4 text-lg text-gray-300 mb-8">
              <p>
                Nossa comunidade é o espaço onde advogados encontram networking real, apoio genuíno e oportunidades de crescimento coletivo. Aqui você conecta com quem entende sua rotina, compartilha desafios e celebra conquistas.
              </p>
              <p>
                Mais que uma plataforma, somos uma rede de profissionais que acreditam que o futuro da advocacia se constrói juntos com prática, conexão e propósito.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary hover:bg-primary/90 text-darker font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 inline-flex items-center"
              >
                Entrar na comunidade
                <ArrowRight className="ml-2" size={18} />
              </a>
              <a
                href="#conteudo"
                onClick={(e) => handleSmoothScroll(e, '#conteudo')}
                className="border-2 border-white/30 hover:border-primary hover:text-primary text-white font-bold py-4 px-8 rounded-full transition-all"
              >
                Saber mais
              </a>
            </div>
          </div>
          <div className="md:w-1/2 order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-xl blur-2xl"></div>
              <div className="relative rounded-xl overflow-hidden shadow-2xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={communityImage}
                  alt="Comunidade de advogados conectados"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="bg-dark/50 backdrop-blur-sm p-4 rounded-lg border border-white/10">
                  <div className="text-primary text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

