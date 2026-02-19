export default function ManifestoPage() {
    return (
        <main className="max-w-3xl mx-auto px-6 py-12">

            {/* TÍTULO PRINCIPAL */}
            <header className="text-center mb-16">
                <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
                    Manifesto Institucional
                </h1>
                <p className="mt-3 text-2xl font-bold text-purple-600">
                    — IvonaTech
                </p>
            </header>

            {/* VISÃO */}
            <section className="mb-14">
                <h2 className="text-2xl font-semibold mb-6">Visão</h2>

                <p className="mb-5 text-zinc-600 leading-relaxed">
                    A IvonaTech nasce como uma empresa de tecnologia criada para reduzir
                    desigualdades históricas de acesso ao conhecimento e oferecer educação
                    avançada, orientação e suporte inteligente para todos,
                    independentemente de origem social, renda ou localização.
                </p>

                <p className="text-zinc-600 leading-relaxed">
                    Nossa visão é clara: elevar o potencial humano em escala global,
                    utilizando a tecnologia como ponte — nunca como barreira.
                </p>
            </section>

            {/* PROPÓSITO */}
            <section className="mb-14">
                <h2 className="text-2xl font-semibold mb-6">Propósito</h2>

                <p className="mb-5 text-zinc-600 leading-relaxed">
                    A IvonaTech existe para preencher lacunas deixadas por sistemas
                    tradicionais, muitas vezes limitados, lentos ou inacessíveis.
                </p>

                <p className="text-zinc-600 leading-relaxed">
                    Criamos soluções que unem inteligência artificial, clareza, design e
                    utilidade real, permitindo que pessoas e organizações tomem decisões
                    melhores, com mais consciência e menos ruído.
                </p>
            </section>

            {/* MISSÃO */}
            <section className="mb-16">
                <h2 className="text-2xl font-semibold mb-6">Missão</h2>

                <p className="mb-5 text-zinc-600 leading-relaxed">
                    Desenvolver produtos de inteligência artificial aplicados à vida real,
                    com foco em presença, direção e impacto positivo.
                </p>

                <p className="text-zinc-600 leading-relaxed">
                    Nossa missão é transformar tecnologia em apoio concreto — não em
                    distração — respeitando o tempo, o contexto e a humanidade de cada
                    pessoa.
                </p>
            </section>

            {/* ENCERRAMENTO */}
            <section className="mt-20 pt-10 border-t border-zinc-200">
                <h2 className="text-2xl font-semibold mb-6">Encerramento</h2>

                <p className="mb-5 text-zinc-600 leading-relaxed">
                    A IvonaTech acredita que tecnologia só tem valor quando amplia a
                    consciência humana.
                </p>

                <p className="text-zinc-600 leading-relaxed">
                    Criamos para apoiar decisões, reduzir ruído e devolver às pessoas o
                    que há de mais essencial: clareza, presença e direção.
                </p>

                <p className="mt-14 text-center font-medium text-zinc-800">
                    IvonaTech — Tecnologia com intenção
                </p>
            </section>

        </main>
    );
}