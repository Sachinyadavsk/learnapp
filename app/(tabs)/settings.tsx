import { Button, View, Text, StyleSheet } from 'react-native';
import { Stack, useRouter } from 'expo-router';


export default function Settings() {

  return (
    <View style={styles.container}>
      <Stack.Screen options={{
        title: 'Setting',
        headerStyle: { backgroundColor: 'blue' },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }} />
      <Button title="Go to first screen" />
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex:1,
    justifyContent:'center',
    alignItems:'center',
  }
})

