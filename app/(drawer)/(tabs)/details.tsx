import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native'

const details = () => {
  const router = useRouter
  const params = useLocalSearchParams();
  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: params.name,
          headerStyle: {backgroundColor:'blue'},
          headerTintColor:'#fff',
          headerTitleStyle:{
            fontWeight:'bold',
          }
        }}
      />
      <Text
        onPress={() => {
          router.call({ name: 'Updated' });
        }}>
        Update the title
      </Text>
    </View>
  )
}

export default details

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
})