export default function Dashboard({ alunos, treinadores }) {
  const alunosComObjetivos = alunos.filter(
    (aluno) => aluno.objetivo && aluno.objetivo.trim() !== ""
  ).length;

  return (
    <div className="dashboard">
      <section className="dashboard-hero">
        <div>
          <span>SEU ESPAÇO FITNESS</span>

          <h1>
            SUPERE SEUS<strong> LIMITES!</strong>
          </h1>

          <p>
            Saúde, força e qualidade de vida começam com dedicação e disciplina.
          </p>
        </div>
      </section>

      <section className="dashboard-sobre">
        <h2>Bem-vindo à Vortex Fitness!</h2>

        <p>
          Nossa academia é dedicada à promoção da saúde, do condicionamento
          físico e do bem-estar. Aqui você pode acompanhar alunos,
          treinadores e informações importantes para uma gestão eficiente.
        </p>

        <div className="dashboard-beneficios">
          <span>🏋️ Musculação</span>
          <span>❤️ Saúde e bem-estar</span>
          <span>🎯 Metas e objetivos</span>
          <span>💪 Treinamento personalizado</span>
        </div>
      </section>

      <section className="dashboard-indicadores">
        <div className="indicador">
          <span>👥</span>
          <h2>{alunos.length}</h2>
          <p>Alunos cadastrados</p>
        </div>

        <div className="indicador">
          <span>🏋️</span>
          <h2>{treinadores.length}</h2>
          <p>Treinadores cadastrados</p>
        </div>

        <div className="indicador">
          <span>🎯</span>
          <h2>{alunosComObjetivos}</h2>
          <p>Alunos com objetivos definidos</p>
        </div>
      </section>
    </div>
  );
}