'use client'

import { useEffect } from 'react'
import { newsItems } from '@/data/news'

export default function NewsSection() {
  useEffect(() => {
    // Swiper initialization
    const script = document.createElement('script')
    script.src = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.js'
    script.async = true
    document.body.appendChild(script)

    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = 'https://cdn.jsdelivr.net/npm/swiper@11/swiper-bundle.min.css'
    document.head.appendChild(link)

    script.onload = () => {
      // CDN から読み込んだ Swiper をグローバルから取り出す
      const SwiperCtor = (window as unknown as { Swiper?: new (selector: string, options: unknown) => unknown }).Swiper
      if (SwiperCtor) {
        new SwiperCtor('.mySwiper', {
          slidesPerView: 1,
          spaceBetween: 30,
          loop: true,
          autoplay: {
            delay: 3000,
            disableOnInteraction: false,
          },
          pagination: {
            el: '.swiper-pagination',
            clickable: true,
          },
        })
      }
    }

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
      if (document.head.contains(link)) {
        document.head.removeChild(link)
      }
    }
  }, [])

  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="text-6xl font-bold mb-24 text-center text-white tracking-wide">
        NEWS
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
        {newsItems.map((item) => (
          <div
            key={item.date}
            className="bg-gray-900 p-4 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 border-t-4 border-[#D4E157] transform hover:-translate-y-2 hover:scale-105"
          >
            {item.images.length > 1 ? (
              <div className="swiper mySwiper">
                <div className="swiper-wrapper">
                  {item.images.map((image, index) => (
                    <div
                      key={index}
                      className="swiper-slide"
                      style={{ background: index === 0 && item.logoBackground ? item.logoBackground : undefined }}
                    >
                      <img
                        src={image}
                        alt={`${item.title} ${index + 1}`}
                        className="w-full bg-cover bg-center rounded-lg shadow-lg h-60 md:h-80 object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div
                style={{
                  backgroundImage: `url(${item.images[0]})`,
                  backgroundSize: 'contain',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'center'
                }}
                className="w-full md:h-80 h-60 bg-cover bg-bottom rounded-lg"
              />
            )}
            <div className="mt-8">
              <span className="text-[#D4E157] font-semibold text-xl">
                {item.date}
              </span>
              <p className="mt-4 text-lg leading-relaxed text-white whitespace-pre-line">
                {item.content}
              </p>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 bg-[#D4E157] text-white px-6 py-2 rounded-full transition duration-300 flex items-center justify-center w-40 mx-auto hover:bg-[#c4d147]"
                >
                  {item.linkText}
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
