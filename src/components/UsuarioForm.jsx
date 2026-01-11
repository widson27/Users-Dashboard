import { useState } from 'react';
import './UsuarioForm.css';

function UsuarioForm({ onAdicionar }) {
    const [nome, setNome] = useState("");
    const [email, setEmail] = useState("");
    const [cidade, setCidade] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        if (!nome || !email || !cidade ) return;

        onAdicionar({
            id: Date.now(),
            name: nome,
            email: email,
            address: {city: cidade},
        });

        setNome("");
        setEmail("");
        setCidade("");
    }

    return(
        <form className="usuario-form" onSubmit={handleSubmit}>
            <input
                placeholder='Nome'
                value={nome}
                onChange={(e) => setNome(e.target.value)}
            />
            <input
                placeholder='Email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
            <input
                placeholder='Cidade'
                value={cidade}
                onChange={(e) => setCidade(e.target.value)}
            />

            <button type='submit'>
                adicionar
            </button>

        </form>
    )
}

export default UsuarioForm;