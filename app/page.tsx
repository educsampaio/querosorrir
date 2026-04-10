import Image from 'next/image'

import whatsappLogo from '@/assets/whatsapp.svg'
import instagramLogo from '@/assets/instagram.svg'
import pinIcon from '@/assets/pin-icon.svg'

export default function Home() {
  return (
    <main className="max-w-106 min-h-dvh px-5 w-full mx-auto space-y-10 flex flex-col justify-center">
      <header className="flex flex-col gap-6 items-center">
        <Image
          src="/logo-querosorrir.jpg"
          alt="Quero sorrir logo"
          width={128}
          height={128}
          priority
          className="size-30 sm:size-32"
        />
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-[1.75rem] sm:text-[2rem] font-semibold text-gray-950 leading-[150%]">
            Quero Sorrir
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Especialistas em saúde bucal e estética dental
          </p>
        </div>
      </header>

      <div className="flex flex-col gap-5">
        <div className="bg-white p-4 border border-gray-200 rounded-lg flex gap-5 items-start">
          <div className="p-2 bg-gray-100 rounded-md">
            <Image src={pinIcon} alt="" width={26} height={26} />
          </div>
          <p className="text-base sm:text-lg leading-7 text-gray-600">
            Rua Alberto Coimbra, 330
            <br />
            Ao lado da Embalagens Globo
            <br />
            Barreiras, Bahia — 47800-175
          </p>
        </div>

        <a
          href="https://wa.me/5577998238810"
          target="_blank"
          className="text-base sm:text-lg font-medium py-4.5 cursor-pointer flex items-center justify-center w-full bg-[#43CD66] rounded-lg text-[#103928] transition-colors hover:bg-[#36A856] relative"
        >
          <Image
            src={whatsappLogo}
            alt=""
            width={24}
            height={24}
            className="absolute left-6"
          />
          Agende pelo WhatApp
        </a>

        <a
          href="https://www.instagram.com/querosorrirodontologia_brrs/"
          target="_blank"
          className="text-base sm:text-lg font-medium py-4.5 cursor-pointer flex items-center justify-center w-full bg-[#4A5DF9] rounded-lg text-white transition-colors hover:bg-[#4150F7] relative"
        >
          <Image
            src={instagramLogo}
            alt=""
            width={24}
            height={24}
            className="absolute left-6"
          />
          Siga no Instagram
        </a>
      </div>

      <footer className="flex justify-center text-center">
        <p className="text-sm sm:text-base text-gray-600 font-medium text-center">
          CNPJ 32.741.950/0001-63
        </p>
      </footer>
    </main>
  )
}
