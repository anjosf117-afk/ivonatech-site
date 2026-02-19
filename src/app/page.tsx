"use client";
import Link from "next/link";

export default function Home() {
  return (
    <main id="Início" className="min-h-screen bg-white text-zinc-900">
      <div id="top" />
      {/* HERO */}
      <section
        className="mx-auto max-w-6xl px-4 pb-16 text-center"
        style={{ paddingTop: 0 }} // <- ajuste aqui
      >
        {/* badge */}
        <div className="mx-auto mt-0 flex justify-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-700 shadow-sm">
            ✨ Ivone · IA com presença (por <span className="text-purple-600 font-medium">IVonaTech</span>)
          </div>
        </div>

        {/* título */}
        <h1 className="mt-10 text-4xl md:text-6xl font-extrabold tracking-tight leading-tight">
          Ivone é uma{" "}
          <span className="text-purple-600">
            presença inteligente
          </span>
        </h1>

        {/* subtítulo */}
        <p className="mt-5 mx-auto max-w-2xl text-base sm:text-lg text-zinc-600 leading-relaxed">
          Desenvolvida para oferecer escuta, acolhimento e organização emocional — com clareza, cuidado e direção.
        </p>

        {/* botão */}
        <div className="mt-8 flex justify-center">
          <a
            href="https://ivone.tech"
            target="_blank"
            style={{

              position: "relative",
              zIndex: 10,
              display: "block",
              width: "100%",
              textAlign: "center",
              padding: "16px 24px",
              borderRadius: "18px",
              fontWeight: 700,
              fontSize: "15px",
              color: "#fff",
              background: "linear-gradient(135deg, #7c3aed 0%, #9333ea 100%)",
              boxShadow: "0 18px 35px rgba(124,58,237,0.25)",
              textDecoration: "none",
              marginBottom: "40px",
            }}
          >
            Ir para a Ivone
          </a>

        </div>

        {/* cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            { title: "Presença real", desc: "Conversas com contexto, intenção e acompanhamento — sem respostas vazias." },
            { title: "Clareza emocional", desc: "Organiza pensamentos e reduz sobrecarga mental com direção prática." },
            { title: "IA aplicada", desc: "Menos teoria. Mais utilidade real para decisões e momentos importantes." },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-zinc-200 bg-white p-6 text-left hover:border-zinc-300 transition"
            >
              <h3 className="text-base font-semibold">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="sobre" className="w-full flex flex-col items-center justify-center text-center py-24">

        {/* Linha suave superior */}
        <div className="w-24 h-px bg-zinc-200 mb-10"></div>

        <h2 className="text-5xl font-extrabold text-zinc-900">
          <span style={{ color: "#7c3aed" }}>IV</span>ONE
        </h2>

        <p className="mt-6 text-zinc-600 text-base max-w-xl">
          Uma presença que organiza, clareia e direciona.
        </p>

        {/* Linha suave inferior */}
        <div className="w-24 h-px bg-zinc-200 mt-10"></div>

      </section>
      <section className="px-6 mt-16">
        <div className="max-w-3xl mx-auto bg-white rounded-3xl shadow-sm border border-zinc-200 p-8 md:p-12 text-center">

          <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 leading-tight font-semibold">
            Não é só uma IA. É uma presença.
          </h2>

          <p className="mt-6 text-zinc-600 text-base md:text-lg leading-relaxed">
            Criada para trazer clareza e reduzir sobrecarga mental — com uma conversa
            que tem direção. Ideal para momentos específicos, decisões e suporte
            emocional com foco em utilidade real.
          </p>

          <Link
            href="https://ivone.tech"
            target="_blank"
            style={{
              marginTop: "24px",
              width: "100%",
              padding: "14px 24px",
              borderRadius: "18px",
              color: "#fff",
              fontWeight: 600,
              fontSize: "16px",
              background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)",
              boxShadow: "0 18px 35px rgba(124,58,237,0.25)",
              border: "none",
              display: "block",
              textAlign: "center",
              cursor: "pointer",
              textDecoration: "none",
            }}
          >
            Falar com a Ivone
          </Link>

        </div>
      </section>
      {/* ========================= */
/* SEÇÃO SOBRE IVONATECH */
/* ========================= */}

      <section
        className="w-full py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">

          {/* TÍTULO */}
          <h2 className="text-3xl md:text-4xl font-semibold text-zinc-900 mb-8" style={{
            marginBottom: "32px"
          }}
          >
            Sobre a{" "}
            <span style={{ color: "#7c3aed" }}>IV</span>
            onaTech
          </h2>

          {/* TEXTO PRINCIPAL */}
          <p className="text-zinc-600 text-base leading-relaxed mb-6">
            A <span style={{ color: "#7c3aed", fontWeight: 600 }}>IV</span>onaTech é uma startup de tecnologia focada no desenvolvimento
            de produtos de inteligência artificial aplicados à vida real.
            Criamos soluções próprias, com design limpo, alta performance
            e foco em utilidade concreta.
          </p>

          <p className="text-zinc-600 text-base leading-relaxed mb-14">
            Nosso primeiro produto, a{" "}
            <span style={{ color: "#7c3aed", fontWeight: 600 }}>IVone</span>,
            representa uma nova forma de interação entre pessoas e IA —
            mais humana, mais clara e mais presente.
          </p>

          {/* CARDS SOBRE */}
          <div className="mt-12 grid grid-cols-1 gap-">

            {/* CARD 1 */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-left shadow-sm" style={{
              marginTop: "48px",
              display: "flex",
              flexDirection: "column",
              gap: "8px"
            }}
            >
              <h3 className="text-base font-semibold">
                Foco em utilidade
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                IA pensada para resolver necessidades reais, com respostas práticas e direcionadas.
              </p>
            </div>

            {/* CARD 2 */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-left shadow-sm" style={{
              marginTop: "48px",
              display: "flex",
              flexDirection: "column",
              gap: "8px"
            }}
            >
              <h3 className="text-base font-semibold">
                Design + performance
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Experiência limpa, rápida e confiável, construída para uso contínuo.
              </p>
            </div>

            {/* CARD 3 */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 text-left shadow-sm" style={{
              marginTop: "48px",
              display: "flex",
              flexDirection: "column",
              gap: "8px"
            }}
            >
              <h3 className="text-base font-semibold">
                Presença
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                Tecnologia que acompanha decisões com contexto, intenção e clareza.
              </p>
            </div>

          </div>

        </div>
      </section>
      {/* ===== VAMOS CONVERSAR ===== */}
      <div id="contato" style={{
        marginTop: "80px",
        marginBottom: "80px",
        backgroundColor: "#ffffff",
        border: "1px solid #e4e4e7",
        borderRadius: "32px",
        padding: "48px 28px",
        boxShadow: "0 15px 40px rgba(0,0,0,0.04)",
        textAlign: "center"
      }}
      >
        <h2
          style={{
            fontSize: "32px",
            fontWeight: 700,
            marginBottom: "20px"
          }}
        >
          Vamos conversar
        </h2>

        <p
          style={{
            fontSize: "18px",
            color: "#52525b",
            maxWidth: "600px",
            margin: "0 auto 36px auto",
            lineHeight: "1.7"
          }}
        >
          Se você quer conhecer a Ivone, usar em momentos específicos ou entender como ela pode ajudar, é só chamar.
        </p>

        <a
          href="mailto:contato@ivone.tech?subject=Contato via site IvonaTech&body=Olá, gostaria de saber mais sobre a Ivone."
          style={{
            background: "linear-gradient(135deg, #7c3aed, #9333ea)",
            color: "#ffffff",
            padding: "16px 40px",
            borderRadius: "999px",
            border: "none",
            fontSize: "16px",
            fontWeight: 600,
            cursor: "pointer",
            boxShadow: "0 10px 30px rgba(124,58,237,0.35)",
            display: "inline-block",
            textDecoration: "none"
          }}
        >
          Entrar em contato
        </a>
      </div>
      {/* ===== FOOTER ===== */}
      <footer
        style={{
          borderTop: "1px solid #e4e4e7",
          padding: "40px 20px",
          textAlign: "center",
          color: "#71717a",
          fontSize: "14px"
        }}
      >
        <p style={{ marginBottom: "8px" }}>
          © 2026 IvonaTech. Todos os direitos reservados.
        </p>

        <p>
          Contato:
          <span style={{ color: "#7c3aed", fontWeight: 500 }}>
            {" "}contato@ivone.tech
          </span>
        </p>
      </footer>
    </main>
  );
}