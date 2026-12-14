
import { useEffect, useState } from "react";
import { supabase } from "./supabase";

import Header from "./componentes/header.jsx";
import Dashboard from "./componentes/dashboard.jsx";
import Alunos from "./componentes/Alunos.jsx";
import Treinadores from "./componentes/Treinadores.jsx";
import Login from "./componentes/login.jsx";
import Profissionais from "./componentes/professores.jsx";
import Planos from "./componentes/planos.jsx";

export default function App() {
  const [usuario, setUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const [alunos, setAlunos] = useState([]);
  const [treinadores, setTreinadores] = useState([]);

  const [pagina, setPagina] = useState("inicio");
  const [mensagem, setMensagem] = useState("");

  // Verificar sessão do usuário
  useEffect(() => {
    let ativo = true;

    async function verificarSessao() {
      const { data, error } = await supabase.auth.getSession();

      if (!ativo) return;

      if (error) {
        setMensagem("Erro ao verificar login: " + error.message);
      }

      setUsuario(data.session?.user ?? null);
      setCarregando(false);
    }

    verificarSessao();

    const { data } = supabase.auth.onAuthStateChange(
      (_evento, session) => {
        if (ativo) {
          setUsuario(session?.user ?? null);
          setMensagem("");
        }
      }
    );

    return () => {
      ativo = false;
      data.subscription.unsubscribe();
    };
  }, []);

  // Carregar dados somente após login
  useEffect(() => {
    if (usuario) {
      carregarDados();
    } else {
      setAlunos([]);
      setTreinadores([]);
      setPagina("inicio");
    }
  }, [usuario]);

  async function carregarDados() {
    const [resultadoAlunos, resultadoTreinadores] =
      await Promise.all([
        supabase
          .from("alunos")
          .select("*")
          .order("id", { ascending: false }),

        supabase
          .from("treinadores")
          .select("*")
          .order("id", { ascending: false }),
      ]);

    if (resultadoAlunos.error) {
      setMensagem("Erro ao carregar alunos: " + resultadoAlunos.error.message);
      return;
    }

    if (resultadoTreinadores.error) {
      setMensagem("Erro ao carregar treinadores: " + resultadoTreinadores.error.message);
      return;
    }

    setAlunos(resultadoAlunos.data || []);
    setTreinadores(resultadoTreinadores.data || []);
  }

  // Entrar na conta
  async function entrar(e) {
    e.preventDefault();
    setMensagem("");

    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password: senha,
    });

    if (error) {
      setMensagem("E-mail ou senha incorretos. Verifique seus dados.");
      return;
    }

    setSenha("");
    setPagina("inicio");
    setMensagem("");
  }

  // Criar conta
  async function cadastrarConta() {
    setMensagem("");

    if (!email.trim() || senha.length < 6) {
      setMensagem("Informe um e-mail e uma senha com pelo menos 6 caracteres.");
      return;
    }

    const { data, error } = await supabase.auth.signUp({
      email: email.trim(),
      password: senha,
    });

    if (error) {
      setMensagem("Erro ao criar conta: " + error.message);
      return;
    }

    if (data.session) {
      setSenha("");
      setMensagem("Conta criada com sucesso!");
    } else {
      setMensagem("Conta criada! Confira seu e-mail para confirmar o cadastro.");
    }
  }

  // Sair da conta
  async function sair() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setMensagem("Erro ao sair: " + error.message);
      return;
    }

    setUsuario(null);
    setAlunos([]);
    setTreinadores([]);
    setEmail("");
    setSenha("");
    setPagina("inicio");
    setMensagem("");
  }

  // Salvar aluno
  async function salvarAluno(aluno) {
    const dados = {
      nome: aluno.nome,
      peso: Number(aluno.peso),
      altura: Number(aluno.altura),
      objetivo: aluno.objetivo,
      user_id: usuario.id,
    };

    const resultado = aluno.id
      ? await supabase.from("alunos").update(dados).eq("id", aluno.id)
      : await supabase.from("alunos").insert([dados]);

    if (resultado.error) {
      setMensagem("Erro ao salvar aluno: " + resultado.error.message);
      return false;
    }

    setMensagem(aluno.id ? "Aluno atualizado com sucesso!" : "Aluno cadastrado com sucesso!");

    await carregarDados();
    return true;
  }

  // Excluir aluno
  async function excluirAluno(id) {
    if (!window.confirm("Deseja realmente excluir este aluno?")) return;

    const { error } = await supabase
      .from("alunos")
      .delete()
      .eq("id", id);

    if (error) {
      setMensagem("Erro ao excluir aluno: " + error.message);
      return;
    }

    setMensagem("Aluno excluído com sucesso!");
    await carregarDados();
  }

  // Salvar treinador
  async function salvarTreinador(treinador) {
    const dados = {
      nome: treinador.nome,
      especialidade: treinador.especialidade,
      user_id: usuario.id,
    };

    const resultado = treinador.id
      ? await supabase.from("treinadores").update(dados).eq("id", treinador.id)
      : await supabase.from("treinadores").insert([dados]);

    if (resultado.error) {
      setMensagem("Erro ao salvar treinador: " + resultado.error.message);
      return false;
    }

    setMensagem(treinador.id ? "Treinador atualizado com sucesso!" : "Treinador cadastrado com sucesso!");

    await carregarDados();
    return true;
  }

  // Excluir treinador
  async function excluirTreinador(id) {
    if (!window.confirm("Deseja realmente excluir este treinador?")) return;

    const { error } = await supabase
      .from("treinadores")
      .delete()
      .eq("id", id);

    if (error) {
      setMensagem("Erro ao excluir treinador: " + error.message);
      return;
    }

    setMensagem("Treinador excluído com sucesso!");
    await carregarDados();
  }

  // Carregando sistema
  if (carregando) {
    return (
      <div className="carregando">
        <h2>VORTEX FITNESS</h2>
        <p>Verificando acesso...</p>
      </div>
    );
  }

  // Exibir login antes de entrar
  if (!usuario) {
    return (
      <Login
        entrar={entrar}
        cadastrarConta={cadastrarConta}
        email={email}
        setEmail={setEmail}
        senha={senha}
        setSenha={setSenha}
        mensagem={mensagem}
      />
    );
  }

  // Área protegida
  return (
    <div className="app">
      <Header />

      <nav className="menu">
        <button onClick={() => setPagina("inicio")}>
          Início
        </button>

        <button onClick={() => setPagina("cadastro")}>
          Cadastro
        </button>

        <button onClick={() => setPagina("treinadores")}>
          Treinadores
        </button>

        <button onClick={() => setPagina("profissionais")}>
          Profissionais
        </button>

        <button onClick={() => setPagina("planos")}>
          Planos e Preços
        </button>

        <button className="btn-sair" onClick={sair}>
          Sair da conta
        </button>
      </nav>

      {mensagem && (
        <div className="mensagem">
          {mensagem}
          <button onClick={() => setMensagem("")}>
            Fechar
          </button>
        </div>
      )}

      {pagina === "inicio" && (
        <Dashboard
          alunos={alunos}
          treinadores={treinadores}
        />
      )}

      {pagina === "cadastro" && (
        <div className="conteudo">
          <section className="card">
            <h2>Área de Cadastro</h2>
            <p>Escolha a área que deseja acessar.</p>

            <div className="acoes">
              <button
                className="btn-principal"
                onClick={() => setPagina("alunos")}
              >
                Cadastrar e gerenciar alunos
              </button>

              <button
                className="btn-principal"
                onClick={() => setPagina("profissionais")}
              >
                Ver profissionais
              </button>
            </div>
          </section>
        </div>
      )}

      {pagina === "alunos" && (
        <Alunos
          alunos={alunos}
          salvarAluno={salvarAluno}
          excluirAluno={excluirAluno}
        />
      )}

      {pagina === "treinadores" && (
        <Treinadores
          treinadores={treinadores}
          salvarTreinador={salvarTreinador}
          excluirTreinador={excluirTreinador}
        />
      )}

      {pagina === "profissionais" && <Profissionais />}

      {pagina === "planos" && <Planos />}

      <footer>
        <p>VORTEX FITNESS © 2026</p>
        <p>Força • Disciplina • Resultado</p>
      </footer>
    </div>
  );
}
