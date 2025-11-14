import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page-container home-wrapper">

      <div className="home-box">
        <h1 className="title home-title">Gerenciador de Usuários</h1>

        <p className="home-subtitle">
          por: <a href="https://github.com/Gamas02">Gamas02</a>
        </p>

        <div className="home-options">
          <Link to="/register" className="btn create home-btn">Cadastrar Usuário</Link>
          <Link to="/users" className="btn edit home-btn">Listar Usuários</Link>
        </div>
      </div>

    </div>
  );
}
