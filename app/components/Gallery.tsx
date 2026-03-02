import Image from "next/image"

export default function Gallery() {
  const images = [
    "/images/g1.png",
    "/images/g2.png",
    "/images/g3.png",
    "/images/g4.png",
    "/images/g5.png",
    "/images/g6.png",
    "/images/g7.png",
    "/images/g8.png",
  ]

  return (
    <section className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-light mb-4">Galeria</h2>
        <p className="text-white/60 max-w-xl mb-4">
          Antes de construir, a gente observa. Antes de executar, a gente entende.
          Aqui na A. Metzler trabalhamos com técnica, escuta e visão.
        </p>

        {/* Masonry */}
        <div className="relative columns-1 sm:columns-2 lg:columns-3 gap-3 space-y-3">
          {images.map((img, i) => (
            <div
              key={i}
              className="break-inside-avoid overflow-hidden rounded-lg"
            >
              <Image
                src={img}
                alt="Galeria"
                width={800}
                height={1000}
                className="w-full h-auto object-cover transition duration-700 hover:scale-[1.03]"
              />
            </div>
          ))}

          {/* Gradiente + Blur no final */}
        <div className="pointer-events-none absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black/70 via-black/40 to-transparent backdrop-blur-[2px]" />
        </div>

        <div className="text-center mt-16">
          <button className="border border-white/40 px-8 py-3 rounded-full text-sm hover:bg-white hover:text-black transition duration-300">
            Ver mais imagens
          </button>
        </div>
      </div>
    </section>
  )
}