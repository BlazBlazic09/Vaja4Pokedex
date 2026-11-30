import { useState, useEffect } from "react";
import { View, Text, FlatList, Image, ActivityIndicator, StyleSheet } from "react-native";

export default function HomeScreen() {
  const [pokemons, setPokemons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPokemons();
  }, []);

  const getPokemons = async () => {
    try {
      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");
      const data = await response.json();

      const pokemonList = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);
          return await res.json();
        })
      );

      setPokemons(pokemonList);
    } catch (error) {
      console.log("Napaka:", error);
    } finally {
      setLoading(false);
    }
  };