import { Button } from '@/components/ui/button'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

function Hero() {
  return (
    <section>
      <div className="mx-auto max-w-screen-xl px-4 pb-8 pt-2 sm:px-6 sm:pb-12 sm:pt-4 lg:px-8 lg:pb-24 lg:pt-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="relative h-64 sm:h-80 lg:order-last lg:h-[600px] w-full flex justify-center lg:justify-end">
            <Image
              alt="Doctors"
              src="/banner/caremebanner.svg"
              width={400}
              height={800}
              className="object-contain h-full"
            />
          </div>

          <div className="lg:pb-12 lg:pt-8 flex flex-col justify-center items-start text-left w-full lg:pr-12">
            <h2 className="text-4xl sm:text-5xl font-bold leading-tight">
              Share your <span className='text-primary'>problems</span> with us
              <br />
              you will <span className='text-primary'>feel lighter</span>
            </h2>

            <p className="mt-6 text-gray-500 text-lg sm:text-xl max-w-lg leading-relaxed">
              Share anything you want. Our professionals are here to guide
              and support you with counseling.
            </p>

            <Link href='/search/General Physician' className="self-start">
              <Button className="mt-8 sm:mt-10 text-lg font-semibold px-10 py-6 rounded-lg shadow-md hover:shadow-lg transition-all">Explore Now</Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero