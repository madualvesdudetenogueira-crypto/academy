import { useState } from "react";

export default function Treinadores({
  treinadores,
  salvarTreinador,
  excluirTreinador,
}) {
  const [nome, setNome] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [editando, setEditando] = useState(null);

  function limpar() {
    setNome("");
    setEspecialidade("");
    setEditando(null);
  }

  function editar(treinador) {
    setNome(treinador.nome);
    setEspecialidade(treinador.especialidade);
    setEditando(treinador.id);
  }

  async function enviar(e) {
    e.preventDefault();

    if (!nome.trim() || !especialidade.trim()) {
      alert("Preencha todos os campos!");
      return;
    }

    const resultado = await salvarTreinador({
      id: editando,
      nome: nome.trim(),
      especialidade: especialidade.trim(),
    });

    if (resultado) limpar();
  }

  return (
    <div className="conteudo">
      <section className="card">
        <h2>{editando ? "Editar treinador" : "Cadastrar treinador"}</h2>

        <form onSubmit={enviar} className="formulario">
          <label>Nome completo</label>
          <input
            value={nome}
            onChange={e => setNome(e.target.value)}
            placeholder="Nome do treinador"
            required
          />

          <label>Especialidade</label>
          <select
            value={especialidade}
            onChange={e => setEspecialidade(e.target.value)}
            required
          >
            <option value="">Selecione a especialidade</option>
            <option value="Musculação">Musculação</option>
            <option value="Personal trainer">Personal trainer</option>
            <option value="Funcional">Treinamento funcional</option>
            <option value="Cardiorrespiratório">Cardiorrespiratório</option>
            <option value="Alongamento">Alongamento</option>
          </select>

          <div className="acoes">
            <button className="btn-principal" type="submit">
              {editando ? "Salvar alterações" : "Cadastrar treinador"}
            </button>

            {editando && (
              <button type="button" className="btn-cancelar" onClick={limpar}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="card">
        <h2>Equipe de treinadores</h2>

        <div className="tabela">
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Especialidade</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {treinadores.map(treinador => (
                <tr key={treinador.id}>
                  <td>{treinador.nome}</td>
                  <td>{treinador.especialidade}</td>
                  <td>
                    <button onClick={() => editar(treinador)}>
                      Editar
                    </button>

                    <button
                      className="btn-excluir"
                      onClick={() => excluirTreinador(treinador.id)}
                    >
                      Excluir
                    </button>
                  </td>
                </tr>
              ))}

              {treinadores.length === 0 && (
                <tr>
                  <td colSpan="3">Nenhum treinador cadastrado ainda.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}