import { useState } from 'react';

export default function PokeDetail({ pokemon, onBack }) {
    const [showBack, setShowBack] = useState(false);

    const sprite = showBack ? pokemon.spriteBack : pokemon.image;

    return (
        <div className="container mt-4" style={{ maxWidth: 600 }}>
            <button className="btn btn-secondary mb-3" onClick={onBack}>← Back</button>
            <div className="card p-4">
                <h2 className="text-capitalize text-center">
                    {pokemon.name}{' '}
                    <small className="text-muted">#{String(pokemon.id).padStart(3, '0')}</small>
                </h2>
                <div className="text-center">
                    <img
                        src={sprite}
                        alt={pokemon.name}
                        style={{ width: 200, height: 200, cursor: 'pointer', imageRendering: 'pixelated' }}
                        onClick={() => setShowBack(s => !s)}
                        title="Click to flip"
                    />
                    <p className="text-muted small">Click image to see back</p>
                </div>
                <ul className="list-group list-group-flush mt-3">
                    <li className="list-group-item">
                        <strong>Height:</strong> {pokemon.height} m
                    </li>
                    <li className="list-group-item">
                        <strong>Weight:</strong> {pokemon.weight} kg
                    </li>
                    <li className="list-group-item text-capitalize">
                        <strong>Abilities:</strong> {pokemon.abilities.join(', ')}
                    </li>
                    <li className="list-group-item text-capitalize">
                        <strong>Types:</strong> {pokemon.types.join(', ')}
                    </li>
                </ul>
            </div>
        </div>
    );
}
