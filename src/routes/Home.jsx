import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "./Home.css";

const Home = () => {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  const getPokemons = async () => {
    try {
      const response = await axios.get(
        "https://pokeapi.co/api/v2/pokemon?limit=50&offset=0"
      );
      setPokemons(response.data.results);
    } catch (error) {
      console.error("Erro ao buscar pokémons:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPokemons();
  }, []);

  return (
    <div>
      <h1>Lista de Pokémons</h1>

      {loading ? (
        <p>Carregando...</p>
      ) : (
        <ul>
          {pokemons.map((pokemon, index) => (
            <li key={pokemon.name}>
              {/* Link para a página de detalhes */}
              <Link to={`/pokemon/${index + 1}`}>
                <h2>{pokemon.name}</h2>
                <img
                  src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${index + 1}.png`}
                  alt={pokemon.name}
                />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Home;
