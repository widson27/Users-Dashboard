import './Busca.css';

function Busca({ valor, onChange }) {
    return (
        <input
            className="busca"
            type="text"
            placeholder="Buscar usuário pelo nome..."
            value={valor}
            onChange={(e) => onChange(e.target.value)}
        />
    );
}

export default Busca;