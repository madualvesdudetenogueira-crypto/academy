import { useState } from "react";

export default function Alunos({
  alunos,
  salvarAluno,
  excluirAluno,
}) {
  const [nome, setNome] = useState("");
  const [peso, setPeso] = useState("");
  const [altura, setAltura] = useState("");
  const [objetivo, setObjetivo] = useState("");
  const [editando, setEditando] = useState(null);
  const [selecionado, setSelecionado] = useState(null);

  async function enviar(e) {
    e.preventDefault();

    if (!nome.trim() || !peso || !altura || !objetivo.trim()) {
      alert("Preencha todos os campos!");
      return;
    }

    if (Number(peso) <= 0 || Number(altura) <= 0) {
      alert("Informe peso e altura válidos!");
      return;
    }

    const resultado = await salvarAluno({
      id: editando,
      nome: nome.trim(),
      peso: Number(peso),
      altura: Number(altura),
      objetivo: objetivo.trim(),
    });

    if (resultado) {
      limpar();
    }
  }

  function limpar() {
    setNome("");
    setPeso("");
    setAltura("");
    setObjetivo("");
    setEditando(null);
  }

  function editar(aluno) {
    setNome(aluno.nome);
    setPeso(String(aluno.peso));
    setAltura(String(aluno.altura));
    setObjetivo(aluno.objetivo);
    setEditando(aluno.id);
    setSelecionado(null);
  }

  return (
    <div className="conteudo">
      <section className="card">
        <h2>{editando ? "Atualizar aluno" : "Cadastrar novo aluno"}</h2>

        <form onSubmit={enviar} className="formulario">
          <label>Nome completo</label>
          <input
            value={nome}
            onChange={e => setNome(e.target.value)}
            placeholder="Digite o nome do aluno"
            required
          />

          <div className="campos-duplos">
            <div>
              <label>Peso (kg)</label>
              <input
                type="number"
                step="0.1"
                min="0.1"
                value={peso}
                onChange={e => setPeso(e.target.value)}
                placeholder="Ex: 75"
                required
              />
            </div>

            <div>
              <label>Altura (metros)</label>
              <input
                type="number"
                step="0.01"
                min="0.1"
                value={altura}
                onChange={e => setAltura(e.target.value)}
                placeholder="Ex: 1.75"
                required
              />
            </div>
          </div>

          <label>Objetivo</label>
          <select
            value={objetivo}
            onChange={e => setObjetivo(e.target.value)}
            required
          >
            <option value="">Selecione o objetivo</option>
            <option value="Emagrecimento">Emagrecimento</option>
            <option value="Ganho de massa muscular">Ganho de massa muscular</option>
            <option value="Condicionamento físico">Condicionamento físico</option>
            <option value="Saúde e bem-estar">Saúde e bem-estar</option>
            <option value="Resistência física">Resistência física</option>
          </select>

          <div className="acoes">
            <button className="btn-principal" type="submit">
              {editando ? "Salvar alterações" : "Cadastrar aluno"}
            </button>

            {editando && (
              <button type="button" className="btn-cancelar" onClick={limpar}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </section>

      {selecionado && (
        <section className="card">
          <h2>Detalhes do aluno</h2>

          <p><strong>Nome:</strong> {selecionado.nome}</p>
          <p><strong>Peso:</strong> {selecionado.peso} kg</p>
          <p><strong>Altura:</strong> {selecionado.altura} m</p>
          <p><strong>Objetivo:</strong> {selecionado.objetivo}</p>

          <div className="acoes">
            <button onClick={() => editar(selecionado)}>Editar</button>
            <button
              className="btn-excluir"
              onClick={() => excluirAluno(selecionado.id)}
            >
              Excluir
            </button>
            <button className="btn-cancelar" onClick={() => setSelecionado(null)}>
              Voltar
            </button>
          </div>
        </section>
      )}

      <section className="card">
        <h2>Alunos cadastrados</h2>

        <div className="tabela">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Peso</th>
                <th>Altura</th>
                <th>Objetivo</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {alunos.map(aluno => (
                <tr key={aluno.id}>
                  <td>{aluno.nome}</td>
                  <td>{aluno.peso} kg</td>
                  <td>{aluno.altura} m</td>
                  <td>{aluno.objetivo}</td>
                  <td>
                    <button onClick={() => setSelecionado(aluno)}>
                      Detalhes
                    </button>
                    <button onClick={() => editar(aluno)}>
                      Editar
                    </button>
                    <button
                      className="btn-excluir"
                      onClick={() => excluirAluno(aluno.id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}

              {alunos.length === 0 && (
                <tr>
                  <td colSpan="5">Nenhum aluno cadastrado ainda.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}