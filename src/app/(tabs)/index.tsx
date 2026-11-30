
import { router } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Image, Pressable, RefreshControl, StyleSheet, Text, TextInput, View } from "react-native";

export default function HomeScreen() {
  const [pokemons, setPokemons] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [error, setError] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    getPokemons();
  }, []);

  const getPokemons = async () => {
    try {
      setError(false);

      const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=20");

      if (!response.ok) {
        throw new Error("Napaka pri pridobivanju Pokémonov");
      }

      const data = await response.json();

      const pokemonList = await Promise.all(
        data.results.map(async (pokemon: any) => {
          const res = await fetch(pokemon.url);

          if (!res.ok) {
            throw new Error("Napaka pri pridobivanju Pokémona");
          }

          return await res.json();
        })
      );

      setPokemons(pokemonList);
    } catch (error) {
      console.log("Napaka:", error);
      setError(true);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    getPokemons();
  };

  const filteredPokemons = pokemons.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="white" />
        <Text style={styles.text}>Nalaganje...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Prišlo je do napake. Poskusi znova.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Pokédex</Text>

      <TextInput
        style={styles.search}
        placeholder="Išči Pokémona..."
        placeholderTextColor="gray"
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredPokemons}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="white"
            colors={["white"]}
          />
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => router.push({ pathname: "/pokemon", params: { name: item.name } } as any)}
          >
            <Image source={{ uri: item.sprites.front_default }} style={styles.image} />
            <Text style={styles.name}>{item.name.toUpperCase()}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black", padding: 15 },
  title: { fontSize: 32, fontWeight: "bold", textAlign: "center", marginVertical: 20, color: "white" },
  search: { backgroundColor: "#222", color: "white", padding: 12, borderRadius: 10, marginBottom: 10 },
  card: { flex: 1, backgroundColor: "#222", margin: 8, padding: 15, borderRadius: 12, alignItems: "center" },
  image: { width: 100, height: 100 },
  name: { fontSize: 16, fontWeight: "bold", marginTop: 5, color: "white" },
  text: { color: "white", fontSize: 16 },
});
