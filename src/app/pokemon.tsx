
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";

export default function PokemonScreen() {
  const { name } = useLocalSearchParams();
  const [pokemon, setPokemon] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getPokemon();
  }, []);

  const getPokemon = async () => {
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
      const data = await response.json();

      setPokemon(data);
    } catch (error) {
      console.log("Napaka:", error);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="white" />
        <Text style={styles.text}>Nalaganje...</Text>
      </View>
    );
  }

  if (error || !pokemon) {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>Prišlo je do napake. Poskusi znova.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Podrobnosti Pokémona</Text>

      <Image source={{ uri: pokemon.sprites.front_default }} style={styles.image} />
      <Text style={styles.name}>{pokemon.name.toUpperCase()}</Text>
      <Text style={styles.text}>Višina: {pokemon.height / 10} m</Text>
      <Text style={styles.text}>Teža: {pokemon.weight / 10} kg</Text>
      <Text style={styles.text}>Tip: {pokemon.types.map((type: any) => type.type.name).join(", ")}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "black", padding: 15, alignItems: "center" },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginTop: 20, color: "white" },
  image: { width: 200, height: 200 },
  name: { fontSize: 24, textAlign: "center", marginTop: 20, fontWeight: "bold", color: "white" },
  text: { fontSize: 16, color: "white", marginTop: 10 },
});
