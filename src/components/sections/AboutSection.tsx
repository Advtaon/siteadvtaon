'use client'

import { useState, useEffect } from 'react'
import { Users } from 'react-feather'
import { ImageGallery } from '@/components/ui/carousel-circular-image-gallery'
type ImageData = { title: string; url: string; thumbUrl?: string }

export default function AboutSection() {
  const [images, setImages] = useState<ImageData[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Usa as URLs fornecidas diretamente (mais rápido que listar via API)
    const rawUrls = [
      'https://bfxsuwczyaulusxlbeqo.supabase.co/storage/v1/object/sign/site/BRU01380.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jNDI4ZTBhNC05NjM2LTRiYmYtYjczZS1lMWU0MjUwMjlkNmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzaXRlL0JSVTAxMzgwLmpwZyIsImlhdCI6MTc2MTg1MjQ5MywiZXhwIjoxNzkzMzg4NDkzfQ.A-1bzD6L5qLYxy02TQjqKhNSzzzFeYUuLBy8nBNK9jk',
      'https://bfxsuwczyaulusxlbeqo.supabase.co/storage/v1/object/sign/site/BRU01392.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jNDI4ZTBhNC05NjM2LTRiYmYtYjczZS1lMWU0MjUwMjlkNmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzaXRlL0JSVTAxMzkyLmpwZyIsImlhdCI6MTc2MTg1MjUwMywiZXhwIjoxNzkzMzg4NTAzfQ.w70G0Er60ihrv6S4xLHz-_yxSbyGP50szGQG6ZzV4yk',
      'https://bfxsuwczyaulusxlbeqo.supabase.co/storage/v1/object/sign/site/BRU01404.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jNDI4ZTBhNC05NjM2LTRiYmYtYjczZS1lMWU0MjUwMjlkNmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzaXRlL0JSVTAxNDA0LmpwZyIsImlhdCI6MTc2MTg1MjUyNywiZXhwIjoxNzkzMzg4NTI3fQ.eXON4MNRchep6UVggfZkgoVNgujvBS2GYZZfa-qnG1k',
      'https://bfxsuwczyaulusxlbeqo.supabase.co/storage/v1/object/sign/site/BRU01438.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jNDI4ZTBhNC05NjM2LTRiYmYtYjczZS1lMWU0MjUwMjlkNmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzaXRlL0JSVTAxNDM4LmpwZyIsImlhdCI6MTc2MTg1MjU1OSwiZXhwIjoxNzkzMzg4NTU5fQ.OefE5CkBuKJRVtCRd0HBfUkzDY1CteXLgUrTJRSqnGE',
      'https://bfxsuwczyaulusxlbeqo.supabase.co/storage/v1/object/sign/site/BRU01452.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jNDI4ZTBhNC05NjM2LTRiYmYtYjczZS1lMWU0MjUwMjlkNmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzaXRlL0JSVTAxNDUyLmpwZyIsImlhdCI6MTc2MTg1MjU2OSwiZXhwIjoxNzkzMzg4NTY5fQ.ef1fbtiiZycneTEah2oJBuvtO-bTk21Q-VucQ0accZw',
      'https://bfxsuwczyaulusxlbeqo.supabase.co/storage/v1/object/sign/site/BRU01453.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jNDI4ZTBhNC05NjM2LTRiYmYtYjczZS1lMWU0MjUwMjlkNmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzaXRlL0JSVTAxNDUzLmpwZyIsImlhdCI6MTc2MTg1MjU3OCwiZXhwIjoxNzkzMzg4NTc4fQ.8SScBz0B6Vkv4nZ3Xqq7X-rmMypY0MWtkldWgS4K6kM',
      'https://bfxsuwczyaulusxlbeqo.supabase.co/storage/v1/object/sign/site/BRU01459.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jNDI4ZTBhNC05NjM2LTRiYmYtYjczZS1lMWU0MjUwMjlkNmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzaXRlL0JSVTAxNDU5LmpwZyIsImlhdCI6MTc2MTg1MjU5NCwiZXhwIjoxNzkzMzg4NTk0fQ.4flbdnZym1cw2Cu02jaul685GvaW-zFWNMh8Kp-i2ik',
      'https://bfxsuwczyaulusxlbeqo.supabase.co/storage/v1/object/sign/site/BRU01467.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jNDI4ZTBhNC05NjM2LTRiYmYtYjczZS1lMWU0MjUwMjlkNmMiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJzaXRlL0JSVTAxNDY3LmpwZyIsImlhdCI6MTc2MTg1MjYwNSwiZXhwIjoxNzkzMzg4NjA1fQ.EV9573CFNQVZI_NdPbgGp9-19QXuhM97p1oxIn9qMi0',
    ]

    const mapped: ImageData[] = rawUrls.map((u, i) => ({
      title: `Foto ${i + 1}`,
      // Render otimizado: largura 1200, qualidade 75
      url: `${u}&width=1200&quality=75&resize=contain`,
      // Thumb para as bolinhas
      thumbUrl: `${u}&width=96&quality=60&resize=cover`,
    }))

    setImages(mapped)
    setLoading(false)
  }, [])
  return (
    <section id="sobre" className="py-20 bg-dark">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              A advocacia mudou <span className="text-primary">e o advogado também.</span>
            </h2>
            <div className="space-y-4 text-lg text-gray-300 mb-8">
              <p>
                O ADV TÁ ON nasceu pra ser o ponto de encontro da nova advocacia prática, digital e com propósito. Aqui, a gente fala sobre o que acontece de verdade: gestão de escritório, marketing jurídico, produtividade, mentalidade e negócios.
              </p>
              <p className="text-xl font-semibold text-primary">
                Somos o ponto de encontro da nova advocacia. Prática, digital e com propósito.
              </p>
            </div>
            <div className="flex items-center gap-4 p-4 bg-primary/10 rounded-lg border border-primary/20">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <Users className="text-primary" size={24} />
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">+5.000</div>
                <div className="text-gray-400">advogados conectados</div>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-xl blur-2xl"></div>
              <div className="relative">
                {loading ? (
                  <div className="flex items-center justify-center h-[500px]">
                    <div className="text-primary text-lg">Carregando imagens...</div>
                  </div>
                ) : (
                  <ImageGallery images={images.length > 0 ? images : undefined} maxImages={12} />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

