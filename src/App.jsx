import { useEffect, useState } from "react";
import { buscarUsuarios } from "./services/api";
import ListaUsuarios from "./components/ListaUsuarios";
import Header from "./components/Header";
import Busca from "./components/Busca";
import UsuarioForm from "./components/UsuarioForm";
import './App.css'


function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(false);
  const [busca, setBusca] = useState("");

  useEffect(() => {
    async function carregar() {
      try {
        setLoading(true);
        const dados = await buscarUsuarios();
        setUsuarios(dados);
      } catch {
        setErro(true);
      } finally {
        setLoading(false);
      }
    }

    carregar();
  }, []);


  const usuariosFiltrados = usuarios.filter((user) =>
    user.name.toLowerCase().includes(busca.toLowerCase())
  );

  function adicionarUsuario(novoUsuario) {
    setUsuarios([novoUsuario, ...usuarios]);
  }

  function editarUsuario(id, novoNome) {
    const novaLista = usuarios.map((user) =>
      user.id === id ? {...user, name: novoNome} : user
    );

    setUsuarios(novaLista);
  }

  function removerUsuario(id) {
    const novaLista = usuarios.filter((user) => user.id !== id);
    setUsuarios(novaLista);
  }


  return (
    <div className="app">
      <Header />
      <UsuarioForm onAdicionar={adicionarUsuario} />
      <Busca valor={busca} onChange={setBusca} />
      <ListaUsuarios
        usuarios={usuariosFiltrados}
        loading={loading}
        erro={erro}
        onRemover={removerUsuario}
        onEditar={editarUsuario}
      />

    </div>
  );
}

export default App;
