import { useState } from "react";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const addUser = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) return;

    try {
      await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });

      setName("");
      setEmail("");

      alert("Usuário cadastrado!");
    } catch (error) {
      console.error("Erro ao adicionar usuário:", error);
    }
  };

  return (
    <div className="page-container">
      <h1 className="title">Cadastrar Usuário</h1>

      <form onSubmit={addUser} className="form-card">

        <div>
          <label>Nome</label>
          <input
            className="input"
            type="text"
            placeholder="Digite o nome..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div>
          <label>Email</label>
          <input
            className="input"
            type="email"
            placeholder="Digite o email..."
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button className="btn create" type="submit">
          Cadastrar
        </button>
      </form>
    </div>
  );
}
