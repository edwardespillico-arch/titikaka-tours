import { useState } from "react";
import {
  Alert,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const TOURS = [
  { id: 1, nombre: "Uros", precio: 40 },
  { id: 2, nombre: "Taquile", precio: 90 },
  { id: 3, nombre: "Amantaní", precio: 150 },
];

export default function App() {
  const [tourSeleccionado, setTourSeleccionado] = useState(TOURS[0]);
  const [personas, setPersonas] = useState("");
  const [resultado, setResultado] = useState(null);

  const cotizar = () => {
    const cantidad = Number(personas);

    if (
      !personas.trim() ||
      !Number.isInteger(cantidad) ||
      cantidad < 1 ||
      cantidad > 20
    ) {
      Alert.alert(
        "Dato inválido",
        "Ingresa un número entero de personas entre 1 y 20.",
      );
      setResultado(null);
      return;
    }

    const subtotal = tourSeleccionado.precio * cantidad;
    const descuento = cantidad >= 5 ? subtotal * 0.1 : 0;
    const total = subtotal - descuento;

    setResultado({
      tour: tourSeleccionado.nombre,
      cantidad,
      subtotal,
      descuento,
      total,
    });
  };

  return (
    <SafeAreaView style={styles.contenedor}>
      <Text style={styles.titulo}>Cotizador de tours</Text>
      <Text style={styles.subtitulo}>Lago Titicaca - Puno</Text>

      <Text style={styles.etiqueta}>Selecciona un tour:</Text>
      <View style={styles.filaTours}>
        {TOURS.map((tour) => {
          const activo = tourSeleccionado.id === tour.id;
          return (
            <Pressable
              key={tour.id}
              onPress={() => {
                setTourSeleccionado(tour);
                setResultado(null);
              }}
              style={[styles.botonTour, activo && styles.botonTourActivo]}
            >
              <Text
                style={[styles.textoTour, activo && styles.textoTourActivo]}
              >
                {tour.nombre}
              </Text>
              <Text
                style={[styles.precioTour, activo && styles.textoTourActivo]}
              >
                S/ {tour.precio}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.etiqueta}>Cantidad de personas:</Text>
      <TextInput
        style={styles.input}
        value={personas}
        onChangeText={setPersonas}
        keyboardType="numeric"
        placeholder="Ej. 5"
        maxLength={2}
      />

      <Pressable style={styles.botonCotizar} onPress={cotizar}>
        <Text style={styles.textoBotonCotizar}>Cotizar</Text>
      </Pressable>

      {resultado && (
        <View style={styles.tarjeta}>
          <Text style={styles.tarjetaTitulo}>
            {resultado.tour} ({resultado.cantidad} personas)
          </Text>
          <View style={styles.filaDetalle}>
            <Text style={styles.detalleLabel}>Subtotal:</Text>
            <Text style={styles.detalleValor}>
              S/ {resultado.subtotal.toFixed(2)}
            </Text>
          </View>
          <View style={styles.filaDetalle}>
            <Text style={styles.detalleLabel}>Descuento (10%):</Text>
            <Text style={styles.detalleValor}>
              - S/ {resultado.descuento.toFixed(2)}
            </Text>
          </View>
          <View style={[styles.filaDetalle, styles.filaTotal]}>
            <Text style={styles.totalLabel}>Total:</Text>
            <Text style={styles.totalValor}>
              S/ {resultado.total.toFixed(2)}
            </Text>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: "#f1f5f9",
    padding: 20,
    justifyContent: "center",
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#0f172a",
    textAlign: "center",
  },
  subtitulo: {
    fontSize: 14,
    color: "#475569",
    textAlign: "center",
    marginBottom: 24,
  },
  etiqueta: {
    fontSize: 14,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
  },
  filaTours: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 20,
  },
  botonTour: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  botonTourActivo: {
    backgroundColor: "#0f172a",
    borderColor: "#0f172a",
  },
  textoTour: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1e293b",
  },
  precioTour: {
    fontSize: 13,
    color: "#475569",
    marginTop: 2,
  },
  textoTourActivo: {
    color: "#ffffff",
  },
  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  botonCotizar: {
    backgroundColor: "#111827",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
  },
  textoBotonCotizar: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
  },
  tarjeta: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  tarjetaTitulo: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0f172a",
    marginBottom: 10,
  },
  filaDetalle: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  detalleLabel: {
    fontSize: 14,
    color: "#475569",
  },
  detalleValor: {
    fontSize: 14,
    color: "#1e293b",
    fontWeight: "500",
  },
  filaTotal: {
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    paddingTop: 8,
    marginTop: 4,
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0f172a",
  },
  totalValor: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#111827",
  },
});
