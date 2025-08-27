import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function App() {
  const [contador, setContador] = useState(0);

  const handleIncrement = () => {
    setContador(contador + 1);
  };

  const handleDecrement = () => {
    contador > 0 && setContador(contador - 1);
  };

  const handleReset = () => {
    setContador(0);
  };
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Contador De Livros</Text>
        <Text style={styles.counterText}>{contador} 📖</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={handleIncrement}>
            <Text style={styles.buttonText}>Aumentar ❤️</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.button} onPress={handleDecrement}>
            <Text style={styles.buttonText}>Diminuir 😥</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.button, styles.resetButton]}
          onPress={handleReset}
        >
          <Text style={styles.buttonText}>Zerar 😵</Text>
        </TouchableOpacity>

        <StatusBar style="auto" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#rgb(252, 245, 181)",
    paddingTop:300,
  },
  card: {
   
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#rgb(78, 44, 5))",
    color: "#000",
    margin: 20,
    borderColor: "#rgb(111,111,111)",
    borderWidth: 2, 
    borderRadius: 60,
    padding: 30,
  },
  title: {
    fontSize: 32,
    fontWeight: "400",
    marginBottom: 20,
    color: "#rgb(201, 172, 139)",
  },
  counterText: {
    fontSize: 50,
    fontWeight: "300",
    color: "#rgb(201, 172, 139)",
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#rgb(201, 172, 139)",
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 20,
    borderColor: "#rgb(255, 255, 255)", // Cor da borda
    borderWidth: 1, // Largura da borda
  },
  buttonText: {
    color: "#rgb(78, 44, 5)",
    fontSize: 18,
    fontWeight: "300",
  },
  buttonContainer: {
    flexDirection: "row-reverse",
    marginBottom: 20,
    gap: 6,
  },
  resetButton: {
    backgroundColor: "#rgb(207, 76, 76)",
  },
});
