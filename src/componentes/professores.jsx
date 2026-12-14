const profissionais = [
  {
    id: 1,
    nome: "Carlos Mendes",
    area: "Musculação",
    especialidade: "Hipertrofia e ganho de massa muscular",
    treino: "Treino ABC, força e resistência muscular",
    icone: "🏋️",
  },
  {
    id: 2,
    nome: "Mariana Costa",
    area: "Treinamento Funcional",
    especialidade: "Condicionamento físico e mobilidade",
    treino: "Circuitos funcionais e exercícios de mobilidade",
    icone: "🤸",
  },
  {
    id: 3,
    nome: "Rafael Oliveira",
    area: "Personal Trainer",
    especialidade: "Emagrecimento e preparação física",
    treino: "Treinos individualizados e exercícios aeróbicos",
    icone: "💪",
  },
  {
    id: 4,
    nome: "Juliana Santos",
    area: "Alongamento e Flexibilidade",
    especialidade: "Flexibilidade e bem-estar",
    treino: "Alongamentos, mobilidade e recuperação",
    icone: "🧘",
  },
];

export default function Profissionais() {
  return (
    <div className="professores-pagina">
      <div className="professores-titulo">
        <span>NOSSA EQUIPE</span>

        <h1>Profissionais e Especialidades</h1>

        <p>
          Conheça nossos profissionais, suas áreas de atuação
          e seus planos de treinamento.
        </p>
      </div>

      <div className="professores-lista">
        {profissionais.map((profissional) => (
          <div className="professor-card" key={profissional.id}>
            <div className="professor-icone">
              {profissional.icone}
            </div>

            <h2>{profissional.nome}</h2>

            <span className="professor-area">
              {profissional.area}
            </span>

            <p>
              <strong>Especialidade:</strong>
              <br />
              {profissional.especialidade}
            </p>

            <p>
              <strong>Plano de treino:</strong>
              <br />
              {profissional.treino}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}