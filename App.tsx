import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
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
});