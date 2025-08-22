import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";

export default function App() {
  // Estados principales
  const [carro, setCarro] = useState(null);
  const [estadoGaraje, setEstadoGaraje] = useState("Cerrado");
  const [mecanico, setMecanico] = useState(null);
  const [zonaAceite, setZonaAceite] = useState("Libre");

  const [parqueadero, setParqueadero] = useState(5);
  const [parqueaderoOcupado, setParqueaderoOcupado] = useState(0);

  // Inputs
  const [nuevoCarro, setNuevoCarro] = useState("");
  const [nuevoMecanico, setNuevoMecanico] = useState("");

  // Funciones
  const ingresarCarro = () => {
    if (nuevoCarro.trim() !== "") {
      if (parqueadero > 0) {
        setCarro(nuevoCarro);
        setEstadoGaraje("Abierto");
        setNuevoCarro("");
      } else {
        alert("No hay espacio en el parqueadero ");
      }
    } else {
      alert("Debes escribir el nombre/placa del carro");
    }
  };

  const asignarMecanico = () => {
    if (carro) {
      if (nuevoMecanico.trim() !== "") {
        setMecanico(nuevoMecanico);
        setNuevoMecanico("");
      } else {
        alert("Debes escribir el nombre del mecánico");
      }
    } else {
      alert("Primero ingresa un carro ");
    }
  };

  const ocuparZonaAceite = () => {
    if (carro) {
      setZonaAceite(zonaAceite === "Libre" ? "Ocupada con el vehiculo " + carro : "Libre");
    } else {
      alert("No hay carro en servicio");
    }
  };

  const ocuparParqueadero = () => {
    if (parqueadero > 0) {
      setParqueadero(parqueadero - 1);
      setParqueaderoOcupado(parqueaderoOcupado + 1);
    } else {
      alert("Parqueadero lleno");
    }
  };

  const desocuparParqueadero = () => {
    if (parqueaderoOcupado > 0) {
      setParqueadero(parqueadero + 1);
      setParqueaderoOcupado(parqueaderoOcupado - 1);
    } else {
      alert("No hay carros para retirar");
    }
  };

  // 🔹 Componente Botón personalizado
  const CustomButton = ({ title, onPress, color }) => (
    <TouchableOpacity style={[styles.button, { backgroundColor: color }]} onPress={onPress}>
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}> FullGas Taller </Text>

      {/* Estado actual */}
      <View style={styles.statusBox}>
        <Text>Carro actual: {carro || "Ninguno"}</Text>
        <Text>Estado del garaje: {estadoGaraje}</Text>
        <Text>Mecánico asignado: {mecanico || "Ninguno"}</Text>
        <Text>Zona cambio de aceite: {zonaAceite}</Text>
        <Text>Espacios libres: {parqueadero}</Text>
        <Text>Espacios ocupados: {parqueaderoOcupado}</Text>
      </View>

      {/* Input para Carro */}
      <TextInput
        style={styles.input}
        placeholder="Marca y placa del carro"
        value={nuevoCarro}
        onChangeText={setNuevoCarro}
      />
      <CustomButton title="Ingresar Carro" onPress={ingresarCarro} color="#4CAF50" />

      {/* Input para Mecánico */}
      <TextInput
        style={styles.input}
        placeholder="Nombre del mecánico"
        value={nuevoMecanico}
        onChangeText={setNuevoMecanico}
      />
      <CustomButton title="Asignar Mecánico" onPress={asignarMecanico} color="#2196F3" />

      {/* Zona de aceite */}
      <CustomButton title="Usar Zona de Aceite" onPress={ocuparZonaAceite} color="#FF9800" />

      {/* Parqueadero */}
      <CustomButton title="Parquear Vehículo" onPress={ocuparParqueadero} color="#9C27B0" />
      <CustomButton title="Salir del Parqueadero" onPress={desocuparParqueadero} color="#E91E63" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ECEFF1",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#263238",
  },
  statusBox: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    width: "90%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  input: {
    height: 45,
    width: "90%",
    borderColor: "#B0BEC5",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    marginVertical: 10,
    backgroundColor: "white",
    textAlign: "center",
    color: "black"
  },
  button: {
    width: "90%",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 6,
    elevation: 2,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
