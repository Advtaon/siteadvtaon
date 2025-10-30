'use client'

import { Instagram, Youtube } from 'react-feather'

export default function Footer() {
  return (
    <footer className="bg-darker border-t border-white/10 py-12">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="mb-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/Logo ADVTáOn-07.png"
                alt="Adv Tá On"
                className="footer-logo"
                style={{ height: '50px', width: 'auto', objectFit: 'contain' }}
                loading="lazy"
                decoding="async"
                width={200}
                height={50}
              />
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              Ecossistema de crescimento real para advogados. Somos o ponto de encontro da nova advocacia. Prática, digital e com propósito. Conteúdo, comunidade e prática para quem vive a advocacia todos os dias.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4 text-primary">Links</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="#comunidade" className="hover:text-primary transition">Comunidade</a></li>
              <li><a href="#conteudo" className="hover:text-primary transition">Conteúdos</a></li>
              <li><a href="https://www.instagram.com/advtaon/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition">Contato</a></li>
              <li><a href="#" className="hover:text-primary transition">Política de Privacidade</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4 text-primary">Redes Sociais</h4>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/advtaon/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://www.youtube.com/@advtaon" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-primary transition" aria-label="YouTube">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col items-end justify-end gap-2">
          <p className="text-gray-400 text-sm text-right">
            &copy; {new Date().getFullYear()} ADV Tá On. Todos os direitos reservados.
          </p>
          <p className="text-gray-300 text-xs text-right">
            Desenvolvido por{' '}
            <a
              href="https://www.kvgroupbr.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-gray-200 transition-colors duration-300 font-semibold"
            >
              KV <span className="text-yellow-400 font-bold">Group</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}

