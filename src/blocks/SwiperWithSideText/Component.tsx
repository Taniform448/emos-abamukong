'use client'
import React from 'react'
import RichText from '@/components/RichText'
import { SwiperWithSideText } from '@/payload-types'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/effect-creative'

import { EffectCreative } from 'swiper/modules'
import { Media } from '@/components/Media'

export const SwiperWithSide: React.FC<SwiperWithSideText> = (props) => {
  const { swiper, title, description } = props

  return (
    <div className="bg-slate-300">
      <div className="container py-16 space-y-8">
        {title && <h2 className="text-5xl text-center font-bold">{title}</h2>}
        {description && <RichText content={description} enableGutter={false} className="text-lg" />}
        <Swiper
          grabCursor={true}
          effect={'creative'}
          creativeEffect={{
            prev: {
              shadow: true,
              translate: [0, 0, -500],
            },
            next: {
              translate: ['100%', 0, 0],
            },
          }}
          loop={true}
          autoplay={{
            delay: 3000,
            pauseOnMouseEnter: true,
          }}
          modules={[EffectCreative]}
          className="mySwiper"
        >
          {swiper?.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="grid md:grid-cols-2 bg-background rounded-xl overflow-hidden">
                {/* Image Section */}

                <div className="aspect-[4/3] md:aspect-auto md:h-full relative">
                  <Media
                    resource={item.image}
                    fill
                    imgClassName="absolute inset-0 w-full h-full object-cover"
                  />
                </div>

                {/* Content Section */}

                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <RichText
                    content={item.richText}
                    enableGutter={false}
                    className="text-lg text-swiper-text-secondary"
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  )
}
