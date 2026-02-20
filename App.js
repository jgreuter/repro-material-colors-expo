import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { Color } from "expo-router"

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Background: {Color.android.dynamic.background ?? "THIS IS NULL"}</Text>
      <Text>OnBackground: {Color.android.dynamic.onBackground ?? "THIS IS NULL"}</Text>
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
  },
});
