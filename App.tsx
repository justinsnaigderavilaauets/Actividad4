import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      {/* Ejercicio 1: Pantalla de bienvenida */}
      <Text>Bienvenidos a mi app</Text>
      <Text>Estoy aprendiendo React Native</Text>

      {/* Ejercicio 2: Tarjeta de presentación */}
      <View style={styles.card}>
        <Text>MI PERFIL</Text>
        <Text>Nombre: Justin Avila</Text>
        <Text>Curso: Primero de Bachillerato</Text>
        <Text>Especialidad: Desarrollo de Software</Text>
      </View>

      {/* Ejercicio 4: Menú de EDUAPP */}
      <Text>EDUAPP</Text>
      <Text>Menú principal</Text>

      <Button
        title="Mis cursos"
        onPress={() => Alert.alert('Cursos', 'Aquí estarán tus cursos')}
      />
      <Button
        title="Tareas"
        onPress={() => Alert.alert('Tareas', 'Aquí estarán tus tareas')}
      />
      <Button
        title="Perfil"
        onPress={() => Alert.alert('Perfil', 'Aquí estará tu perfil')}
      />

      {/* Ejercicio 3: Botón con una acción */}
      <Text>Presiona el botón para recibir un saludo</Text>
      <Button
        title="SALUDAR"
        onPress={() => Alert.alert('¡Hola!', 'Bienvenido a mi aplicación')}
      />

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  card: {
    alignItems: 'center',
    gap: 4,
  },
});