const BASE_URL = "https://pokeapi.co/api/v2/pokemon";

export async function fetchPokemons(limit = 20, offset = 0) {
    const response = await fetch(`${BASE_URL}?limit=${limit}&offset=${offset}`);
    if (!response.ok) throw new Error("");
    const listData = await response.json();
    const detailPromises = listData.results.map((pokemon) =>
        fetchPokemonDetail(pokemon.url)
    );
    return {
        count: listData.count,
        results: await Promise.all(detailPromises),
    };
}

export async function fetchAllPokemonList() {
    const response = await fetch(`${BASE_URL}?limit=2000`);
    if (!response.ok) throw new Error("");
    const data = await response.json();
    return data.results;
}

export async function fetchPokemonsByType(type) {
    const response = await fetch(`https://pokeapi.co/api/v2/type/${type}`);
    if (!response.ok) throw new Error("");
    const data = await response.json();
    return data.pokemon.map(p => p.pokemon);
}

export async function fetchPokemonsByAbility(ability) {
    const response = await fetch(`https://pokeapi.co/api/v2/ability/${ability}`);
    if (!response.ok) throw new Error("");
    const data = await response.json();
    return data.pokemon.map(p => p.pokemon);
}

export async function fetchDetailsList(list) {
    return Promise.all(list.map(p => fetchPokemonDetail(p.url)));
}

async function fetchPokemonDetail(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error("");
    const pokemonData = await response.json();
    return {
        id: pokemonData.id,
        name: pokemonData.name,
        image: pokemonData.sprites.front_default,
        spriteBack: pokemonData.sprites.back_default,
        height: pokemonData.height / 10,
        weight: pokemonData.weight / 10,
        abilities: pokemonData.abilities.map((a) => a.ability.name),
        types: pokemonData.types.map((t) => t.type.name),
    };
}
