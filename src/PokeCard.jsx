export default function PokeCard({ pokemon, onClick }) {
    return (
        <div className="poke-card" onClick={onClick}>
            <img src={pokemon.image} alt={pokemon.name} />
            <p>{pokemon.name}</p>
        </div>
    );
}
