import { useState } from "react";
import "./ListaUsuarios.css"

function ListaUsuarios({ usuarios, loading, erro, onRemover, onEditar }) {
  const [editandoId, setEditandoId] = useState(null);
  const [nomeEditado, setNomeEditado] = useState("");

  if (loading) return <p>Carregando usuários...</p>;
  if (erro) return <p>Erro ao carregar usuários</p>;

  return (
    <ul className="lista-usuarios">
      {usuarios.map((user) => (
        <li key={user.id}>
          {editandoId === user.id ? (
            <>
              <input
                value={nomeEditado}
                onChange={(e) => setNomeEditado(e.target.value)}
              />
              <button
                className="btn-salvar"
                onClick={() => {
                  onEditar(user.id, nomeEditado);
                  setEditandoId(null);
                }}
              >
                Salvar
              </button>
            </>
          ) : (
            <>
              <div>
                <strong>{user.name}</strong>
                <span>{user.email}</span>
                <span>{user.address.city}</span>
              </div>

              <div>
                <button
                  className="btn-editar"
                  onClick={() => {
                    setEditandoId(user.id);
                    setNomeEditado(user.name);
                  }}
                >
                  Editar
                </button>
                <button 
                  className="btn-remover "
                  onClick={() => onRemover(user.id)}
                >
                  Remover
                </button>
              </div>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default ListaUsuarios;