
import { StyleSheet, Text, View } from "react-native";

export default function PokemonScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Podrobnosti Pokémona</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f2f2f2", padding: 15 },
  title: { fontSize: 28, fontWeight: "bold", textAlign: "center", marginTop: 20 },
});
