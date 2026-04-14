import { View, Text, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';

export default function TabOneScreen() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 20,
      }}
    >
      <Text style={{ fontSize: 24, marginBottom: 30 }}>Xush kelibsiz</Text>

      {/* Login sahifasiga Link */}
      <Link href="/(auth)/login" asChild>
        <TouchableOpacity
          style={{
            backgroundColor: '#2563eb',
            width: '100%',
            padding: 15,
            borderRadius: 10,
            alignItems: 'center',
            marginBottom: 15,
          }}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>
            Login sahifasiga o'tish
          </Text>
        </TouchableOpacity>
      </Link>

      {/* Register sahifasiga Link */}
      <Link href="/(auth)/register" asChild>
        <TouchableOpacity
          style={{
            backgroundColor: '#e5e7eb',
            width: '100%',
            padding: 15,
            borderRadius: 10,
            alignItems: 'center',
          }}
        >
          <Text style={{ color: 'black', fontWeight: 'bold' }}>
            Ro'yxatdan o'tish
          </Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
