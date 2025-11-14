import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:3000/users");

      if (!response.ok) throw new Error(`Erro na rede: ${response.status}`);

      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Erro ao buscar usuários:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    try {
      const response = await fetch(`http://localhost:3000/users/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Erro ao deletar usuário");

      setUsers(users.filter((u) => u.id !== id));
    } catch (error) {
      console.error("Erro ao deletar usuário:", error);
    }
  };

  return (
    <div className="page-container">
      <h1 className="title">Lista de Usuários</h1>

      {loading ? (
        <p className="loading">Carregando...</p>
      ) : users.length === 0 ? (
        <p className="empty">Nenhum usuário encontrado</p>
      ) : (
        <div className="card-list">
          {users.map((user) => (
            <div className="user-card" key={user.id}>
              <div className="user-info">
                <h3>{user.name}</h3>
                <p>{user.email}</p>
              </div>

              <div className="actions">
                <button
                  className="btn edit"
                  onClick={() => navigate(`/edit/${user.id}`)}
                >
                  Editar
                </button>

                <button
                  className="btn delete"
                  onClick={() => deleteUser(user.id)}
                >
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
