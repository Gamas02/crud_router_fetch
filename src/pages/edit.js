import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await fetch(`http://localhost:3000/users/${id}`);

        if (!response.ok) {
          throw new Error(`Erro ao buscar usuário: ${response.status}`);
        }

        const data = await response.json();
        setName(data.name);
        setEmail(data.email);
      } catch (error) {
        console.error(error);
      }
    };

    fetchUser();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`http://localhost:3000/users/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email })
      });

      if (!response.ok) {
        throw new Error(`Erro ao atualizar usuário: ${response.status}`);
      }

      navigate("/users");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="page-container">
      <h1 className="title">Editar Usuário</h1>

      <form className="form-card" onSubmit={handleSubmit}>
        <label>Nome:</label>
        <input
          className="input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Email:</label>
        <input
          className="input"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button className="btn edit" type="submit">
          Salvar
        </button>
        <button
          type="button"
          className="btn delete"
          onClick={() => navigate("/users")}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
}
