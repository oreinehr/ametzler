import Image from "next/image"

export default function Hero() {
  return (
    <section className="relative h-screen">
      <Image
        src="/images/hero1.png"
        alt="Hero"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black" />

      {/* Wrapper alinhado igual ao Navbar */}
      <div className="absolute bottom-20 w-full">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-5xl md:text-6xl font-light leading-tight text-left">
            Soluções em <br /> construção
          </h1>
        </div>
      </div>
    </section>
  )
}