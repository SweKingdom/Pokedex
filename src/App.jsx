import { useState, useEffect, useRef } from 'react'
import { fetchPokemons, fetchAllPokemonList, fetchPokemonsByType, fetchPokemonsByAbility, fetchDetailsList } from './data.js';
import PokeCard from './PokeCard.jsx'
import PokeDetail from './PokeDetail.jsx'
import SearchBar from './SearchBar.jsx'
import './App.css'

const PAGE_SIZE = 20;

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);

  const [filters, setFilters] = useState({ name:'', type:'', ability:'', minWeight:null, maxWeight:null, minHeight:null, maxHeight:null });
  const [searchPage, setSearchPage] = useState(0);
  const [searchResults, setSearchResults] = useState([]);
  const [searchTotal, setSearchTotal] = useState(0);
  const [searchLoading, setSearchLoading] = useState(false);
  const allListRef = useRef(null);

  const isSearchMode = !!(filters.name || filters.type || filters.ability);

  useEffect(() => {
    if (isSearchMode) return;
    setLoading(true);
    fetchPokemons(PAGE_SIZE, page * PAGE_SIZE)
      .then(data => { setTotal(data.count); setPokemon(data.results); })
      .finally(() => setLoading(false));
  }, [page, isSearchMode]);

  useEffect(() => {
    if (!isSearchMode) return;
    const run = async () => {
      setSearchLoading(true);
      try {
        if (!allListRef.current) allListRef.current = await fetchAllPokemonList();
        let list = allListRef.current;
        if (filters.name) list = list.filter(p => p.name.includes(filters.name));
        if (filters.type) {
          const names = new Set((await fetchPokemonsByType(filters.type)).map(p => p.name));
          list = list.filter(p => names.has(p.name));
        }
        if (filters.ability) {
          const names = new Set((await fetchPokemonsByAbility(filters.ability)).map(p => p.name));
          list = list.filter(p => names.has(p.name));
        }
        setSearchTotal(list.length);
        setSearchResults(await fetchDetailsList(list.slice(searchPage * PAGE_SIZE, (searchPage + 1) * PAGE_SIZE)));
      } catch {
        setSearchResults([]); setSearchTotal(0);
      } finally {
        setSearchLoading(false);
      }
    };
    run();
  }, [filters.name, filters.type, filters.ability, searchPage, isSearchMode]);

  const handleSearch = (f) => { setFilters(f); setSearchPage(0); };

  const base = isSearchMode ? searchResults : pokemon;
  const displayed = base.filter(p =>
    (filters.minWeight === null || p.weight >= filters.minWeight) &&
    (filters.maxWeight === null || p.weight <= filters.maxWeight) &&
    (filters.minHeight === null || p.height >= filters.minHeight) &&
    (filters.maxHeight === null || p.height <= filters.maxHeight)
  );

  const currentPage = isSearchMode ? searchPage : page;
  const setCurrentPage = isSearchMode ? setSearchPage : setPage;
  const totalPages = Math.ceil((isSearchMode ? searchTotal : total) / PAGE_SIZE);
  const isLoading = isSearchMode ? searchLoading : loading;

  if (selected) return <PokeDetail pokemon={selected} onBack={() => setSelected(null)} />;

  return (
    <>
      <h1>Pokedex</h1>
      <SearchBar onSearch={handleSearch} />
      {isLoading ? <p>Laddar...</p> : (
        <section id="pokemon-grid">
          {displayed.length > 0
            ? displayed.map(p => <PokeCard key={p.name} pokemon={p} onClick={() => setSelected(p)} />)
            : <p>No Pokémon found.</p>}
        </section>
      )}
      <div id="pagination">
        <button onClick={() => setCurrentPage(p => p - 1)} disabled={currentPage === 0}>Previous</button>
        <span>Page {currentPage + 1} of {totalPages || 1}</span>
        <button onClick={() => setCurrentPage(p => p + 1)} disabled={currentPage >= totalPages - 1}>Next</button>
      </div>
    </>
  );
}

export default App
