export default function Contact() {
  return (
    <section className="py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16">
        <h2 className="text-5xl font-light">
          Vamos criar <br /> algo juntos!
        </h2>

        <form className="space-y-4">
          <input
            type="text"
            placeholder="Last Name"
            className="w-full bg-transparent border border-white/30 p-3 rounded-md"
          />
          <input
            type="text"
            placeholder="First Name"
            className="w-full bg-transparent border border-white/30 p-3 rounded-md"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-transparent border border-white/30 p-3 rounded-md"
          />
          <textarea
            placeholder="Message"
            className="w-full bg-transparent border border-white/30 p-3 rounded-md h-32"
          />
          <button className="bg-white text-black px-6 py-3 rounded-full w-full hover:opacity-90 transition">
            Enviar mensagem
          </button>
        </form>
      </div>
    </section>
  )
}