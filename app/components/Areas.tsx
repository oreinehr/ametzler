"use client"

export default function Areas() {
  return (
    <section className="py-32 bg-black text-white">

      {/* ----------------- Corporativos ----------------- */}
      <div className="max-w-7xl mx-auto px-6 space-y-4">

        <p className="text-white/50 text-lg">Projetos</p>
        <h3 className="text-6xl font-light tracking-tight">
          Corporativos
        </h3>
      </div>

      {/* Imagens alinhadas com o texto */}
      <div className="max-w-7xl mx-auto px-6 flex justify-start gap-6 mt-12">
        <img
          src="/images/p1.png"
          alt=""
          className="h-[520px] w-[420px] object-cover rounded-[30px]"
        />
        <img
          src="/images/p2.png"
          alt=""
          className="h-[520px] w-[420px] object-cover rounded-[30px]"
        />
        <img
          src="/images/p3.png"
          alt=""
          className="h-[520px] w-[420px] object-cover rounded-[30px]"
        />
      </div>

      {/* ----------------- Residenciais ----------------- */}
      <div className="max-w-7xl mx-auto px-6 mt-24 space-y-4 text-right">
        <span className="text-white/40 text-lg">Áreas de atuação</span>
        <p className="text-white/50 text-lg">Projetos</p>
        <h3 className="text-6xl font-light tracking-tight">
          Residenciais
        </h3>
      </div>

      {/* Imagens alinhadas com o texto (invertido) */}
      <div className="max-w-7xl mx-auto px-6 flex justify-end gap-6 mt-12">
        <img
          src="/images/p1.png"
          alt=""
          className="h-[520px] w-[420px] object-cover rounded-[30px]"
        />
        <img
          src="/images/p2.png"
          alt=""
          className="h-[520px] w-[420px] object-cover rounded-[30px]"
        />
        <img
          src="/images/p3.png"
          alt=""
          className="h-[520px] w-[420px] object-cover rounded-[30px]"
        />
      </div>

    </section>
  )
}