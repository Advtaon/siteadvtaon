'use client'

import { ArrowRight } from 'react-feather'

export default function CTASection() {
  const whatsappLink = "https://wa.me/5592993797745?text=Ol%C3%A1%2C%20gostaria%20de%20saber%20mais%20sobre%20a%20comunidade"

  return (
    <section id="cta" className="py-24 bg-gradient-to-r from-primary/20 via-primary/10 to-secondary/10">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          A advocacia real tá on. <span className="text-primary">E você?</span>
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
          Junte-se à comunidade que está redefinindo o futuro da advocacia.
        </p>
        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center bg-primary hover:bg-primary/90 text-darker font-bold py-5 px-12 rounded-full transition-all transform hover:scale-105 text-lg shadow-2xl hover:shadow-3xl"
        >
          Quero fazer parte
          <ArrowRight className="ml-3" size={20} />
        </a>
      </div>
    </section>
  )
}

