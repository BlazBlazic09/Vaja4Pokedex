import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Text, View } from "react-native";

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

   if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="red" />
        <Text>Nalaganje...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pokédex</Text>

      <FlatList
        data={pokemons}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.sprites.front_default }} style={styles.image} />
            <Text style={styles.name}>{item.name.toUpperCase()}</Text>
          </View>
        )}
      />
    </View>
  );
}