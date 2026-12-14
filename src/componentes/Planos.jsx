
const planos = [
  {
    nome: "Mensal",
    preco: "R$ 99,90",
    periodo: "por mês",
    descricao: "Ideal para começar",
  },
  {
    nome: "Trimestral",
    preco: "R$ 269,90",
    periodo: "a cada 3 meses",
    descricao: "Mais economia para você",
  },
  {
    nome: "Anual",
    preco: "R$ 899,90",
    periodo: "por ano",
    descricao: "Melhor opção de economia",
    destaque: true,
  },
];

export default function Planos() {
  return (
    <div className="planos-pagina">

      <section className="planos-cabecalho">
        <span>VORTEX FITNESS</span>
        <h1>Planos e Atendimento</h1>
        <p>
          Escolha seu plano e comece sua jornada de saúde,
          força e qualidade de vida!
        </p>
      </section>

      <section className="planos-lista">
        {planos.map((plano) => (
          <div
            className={`plano-card ${plano.destaque ? "plano-destaque" : ""}`}
            key={plano.nome}
          >
            {plano.destaque && (
              <span className="plano-selo">MAIS ECONÔMICO</span>
            )}

            <h2>{plano.nome}</h2>
            <h3>{plano.preco}</h3>
            <p>{plano.periodo}</p>
            <p>{plano.descricao}</p>
          </div>
        ))}
      </section>

      <section className="planos-atendimento">
        <h2>Horários de Atendimento</h2>

        <p>🕒 Segunda a sexta: 06h às 22h</p>
        <p>🕒 Sábado: 08h às 14h</p>
        <p>🕒 Domingo e feriados: consultar disponibilidade</p>

        <p className="aviso-planos">
          Horários de exemplo. Atualize conforme o funcionamento da academia.
        </p>
      </section>

      <section className="planos-contato">
        <h2>Entre em Contato</h2>

        <div className="contato-item">
          <span>📱 WhatsApp</span>
          <p>(24) 99999-9999</p>
        </div>

        <div className="contato-item">
          <span>☎️ Telefone</span>
          <p>(24) 3333-3333</p>
        </div>

        <div className="contato-item">
          <span>✉️ E-mail</span>
          <p>contato@vortexfitness.com.br</p>
        </div>

        <h3>Quer contratar um plano?</h3>

        <p>
          Entre em contato com nossa equipe pelo WhatsApp,
          telefone ou e-mail para conhecer nossos planos
          e realizar sua matrícula.
        </p>

        <a
          className="botao-whatsapp"
          href="https://wa.me/5524999999999"
          target="_blank"
          rel="noopener noreferrer"
        >
          💬 Falar pelo WhatsApp
        </a>
      </section>

    </div>
  );
}
