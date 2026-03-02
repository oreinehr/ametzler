import Image from "next/image"

export default function About() {
  return (
    <section className="py-32 bg-black">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center px-6">
        <Image
          src="/images/sobre.png"
          alt="Sobre"
          width={900}
          height={700}
          className="rounded-lg"
        />

        <div>
          <h2 className="text-4xl mb-3 font-light">Sobre nós</h2>
          <p className="text-white/70 mb-6">
            Antes de construir, a gente observa. Antes de executar,
            a gente entende. Aqui na A. Metzler trabalhamos com técnica,
            escuta e visão.
          </p>

          <button className="border border-white px-6 py-3 rounded-lg text-sm hover:bg-white hover:text-black transition">
            Ver mais
          </button>
        </div>
      </div>
    </section>
  )
}