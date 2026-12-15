import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View, Button, Alert } from 'react-native';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.scrollContainer}>
      <View style={styles.container}>
        {}
        <View style={styles.section}>
          <Text>Bienvenidos a mi app</Text>
          <Text>Estoy aprendiendo React Native</Text>
        </View>

        {}
        <View style={styles.section}>
          <Text>MI PERFIL</Text>
          <Text>Nombre: Justin Avila</Text>
          <Text>Curso: Primero de Bachillerato</Text>
          <Text>Especialidad: Desarrollo de Software</Text>
        </View>

        {}
        <View style={styles.section}>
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
        </View>

        {}
        <View style={styles.section}>
          <Text>Presiona el botón para recibir un saludo</Text>
          <Button
            title="SALUDAR"
            onPress={() => Alert.alert('¡Hola!', 'Bienvenido a mi aplicación')}
          />
        </View>

        {}
        <View style={styles.section}>
          <Text>Mi institución educativa</Text>
          <Text>Bienvenido al portal académico de la institución</Text>
          <Button
            title="Oferta académica"
            onPress={() =>
              Alert.alert(
                'Oferta académica',
                'Bachillerato y formación técnica en Desarrollo de Software.'
              )
            }
          />
          <Button
            title="Horarios"
            onPress={() =>
              Alert.alert(
                'Horarios',
                'Jornada de clases de lunes a viernes según tu paralelo.'
              )
            }
          />
          <Button
            title="Contacto"
            onPress={() =>
              Alert.alert(
                'Contacto',
                'Secretaría y coordinación académica disponibles en horario escolar.'
              )
            }
          />
        </View>

        {}
        <View style={styles.section}>
          <Text>Mi agenda</Text>
          <Text>Justin Avila</Text>
          <Button
            title="Clases"
            onPress={() =>
              Alert.alert(
                'Clases',
                'Revisa tus materias del día: matemáticas, física, programación y más.'
              )
            }
          />
          <Button
            title="Actividades"
            onPress={() =>
              Alert.alert(
                'Actividades',
                'Avances de proyectos, prácticas de código y entregas pendientes.'
              )
            }
          />
          <Button
            title="Recordatorios"
            onPress={() =>
              Alert.alert(
                'Recordatorios',
                'Guardar cambios en VS Code, hacer commit en Git y revisar pendientes.'
              )
            }
          />
        </View>

        <StatusBar style="auto" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flexGrow: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    paddingVertical: 24,
  },
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 18,
    paddingHorizontal: 16,
  },
  section: {
    alignItems: 'center',
    gap: 8,
  },
});