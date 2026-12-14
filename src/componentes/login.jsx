
export default function Login({
  entrar,
  cadastrarConta,
  email,
  setEmail,
  senha,
  setSenha,
  mensagem
}) {
  return (
    <div className="tela-login">
      <div className="login-box">

        <h1>VORTEX <span>FITNESS</span></h1>

        <p className="login-slogan">
          FORÇA • DISCIPLINA • RESULTADO
        </p>

        <div className="login-titulo">
          <h2>Bem-vindo!</h2>
          <p>Entre ou crie sua conta para acessar o sistema.</p>
        </div>

        <form onSubmit={entrar}>
          <label>E-mail</label>

          <input
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Senha</label>

          <input
            type="password"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
            minLength={6}
          />

          <button type="submit">
            ENTRAR NO SISTEMA
          </button>

          <button
            type="button"
            className="botao-cadastro"
            onClick={() => cadastrarConta()}
          >
            CRIAR UMA CONTA
          </button>
        </form>

        {mensagem && (
          <p className="login-mensagem">
            {mensagem}
          </p>
        )}

        <p className="login-rodape">
          © 2026 VORTEX FITNESS
        </p>

      </div>
    </div>
  );
}
