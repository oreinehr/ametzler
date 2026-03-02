export default function Valores() {
  return (
    <section className="bg-black text-white w-full py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">

        <div className="space-y-20">

          {/* Confiança */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide">
              Confiança
            </h2>
            <p className="text-xs md:text-sm text-gray-400 max-w-[220px] mt-4 lg:mt-0 lg:ml-auto">
              para gerenciar e construir
            </p>
          </div>

          {/* Atendimento */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide">
              Atendimento
            </h2>
            <p className="text-xs md:text-sm text-gray-400 max-w-[240px] mt-4 lg:mt-0 lg:ml-auto">
              focado na necessidade do cliente
            </p>
          </div>

          {/* Gestão */}
          <div className="grid grid-cols-1 lg:grid-cols-2 items-center">
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-light tracking-wide">
              Gestão
            </h2>
            <p className="text-xs md:text-sm text-gray-400 max-w-[220px] mt-4 lg:mt-0 lg:ml-auto">
              de custos eficientes
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}