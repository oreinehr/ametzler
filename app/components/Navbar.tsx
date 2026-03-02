import Image from "next/image"

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-6">
        
        {/* Logo PNG */}
        <div className="relative w-8 h-8">
          <Image
            src="/images/logo.png"
            alt="Logo"
            fill
            className="object-contain"
            priority
          />
        </div>

        <nav className="hidden md:flex gap-10 text-sm text-white/70">
          <a href="#">Home</a>
          <a href="#">Portfólio</a>
          <a href="#">Galeria</a>
          <a href="#">Sobre</a>
          <a href="#">Contato</a>
        </nav>

        <button className="bg-white text-black px-4 py-2 rounded-full text-sm">
          Fale conosco
        </button>
      </div>
    </header>
  )
}