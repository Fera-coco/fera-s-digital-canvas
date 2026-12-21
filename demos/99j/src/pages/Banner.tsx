import type {ReactNode} from 'react'
import {IMG} from '../store'

/* Page banner: one wide photo on laptops with the title on the dark right side,
   a tighter crop on phones with the title at the bottom. */
export function Banner({img, mobileImg, alt, children}: {img: string; mobileImg?: string; alt: string; children: ReactNode}) {
  return (
    <section className="relative h-[24rem] overflow-hidden bg-[#2a1a12] sm:h-[28rem] lg:h-[30rem]">
      <picture>
        <source media="(min-width: 1024px)" srcSet={IMG(img)} />
        <img src={IMG(mobileImg ?? `${img}-m`)} alt={alt} className="absolute inset-0 h-full w-full object-cover object-[center_12%] lg:object-[center_35%]" />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent from-30% to-black/70 lg:bg-gradient-to-r lg:from-transparent lg:from-50% lg:to-[#140a05]/45" />
      <div className="rise absolute inset-x-0 bottom-8 px-4 text-center text-white sm:bottom-10 lg:inset-y-0 lg:left-auto lg:right-[5%] lg:flex lg:w-[30rem] lg:flex-col lg:items-center lg:justify-center">
        {children}
      </div>
    </section>
  )
}
