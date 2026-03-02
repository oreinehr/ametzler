import Image from "next/image"

const projects = [
  { img: "/images/1.png" },
  { img: "/images/2.png" },
  { img: "/images/3.png" },
]

export default function Projects() {
  return (
    <section className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl mb-4 font-light">Projetos</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="relative group overflow-hidden rounded-xl"
            >
              <Image
                src={project.img}
                alt="Projeto"
                width={500}
                height={600}
                className="object-cover transition duration-500 group-hover:scale-105"
              />

              {/* Overlay como background gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition duration-500" />

              {/* Conteúdo */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-lg">Título</h3>
                <p className="text-sm text-white/70">
                  Lorem ipsum dolor sit amet.
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button className="border border-white px-6 py-3 rounded-full text-sm hover:bg-white hover:text-black transition">
            Ver mais projetos
          </button>
        </div>
      </div>
    </section>
  )
}