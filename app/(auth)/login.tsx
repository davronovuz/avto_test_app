import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  KeyboardAvoidingView, 
  Platform,
  Image
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Car, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';
// Telefon raqamini formatlash uchun
import { TextInputMask } from 'react-native-masked-text';
// Notchdan qochish uchun
import { useSafeAreaInsets } from 'react-native-safe-area-context'; 

export default function LoginScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  
  // Inputlar uchun holatlar (state)
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [secureText, setSecureText] = useState(true);

  // Kirish funksiyasi (Hozircha faqat yo'naltiradi)
  const handleLogin = () => {
    // Kelajakda bu yerda tekshirish mantiqi bo'ladi
    router.replace('/(tabs)');
  };

  return (
    <View className="flex-1 bg-[#F5F8FF]">
      <StatusBar style="dark" />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        className="flex-1"
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1 }} 
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Tepa qism: Bezaksiz, faqat notchdan qochamiz */}
          <View style={{ paddingTop: insets.top + 30 }} className="px-8 pb-10">
            {/* 1. Dumaloq belgi (Logo) */}
            <View className="bg-blue-600 w-16 h-16 rounded-full justify-center items-center shadow-lg shadow-blue-300 mb-10">
              <Car color="white" size={28} />
            </View>
            
            {/* 2. Sarlavha va Tavsif */}
            <Text className="text-gray-900 text-4xl font-extrabold mb-3 tracking-tight">
              Xush kelibsiz!
            </Text>
            <Text className="text-gray-500 text-lg font-medium leading-6 pr-10">
              Kirish uchun telefon raqamingizni kiriting.
            </Text>
          </View>

          {/* 3. Pastki oq kontent qismi */}
          <View className="flex-1 bg-white rounded-t-[40px] px-8 pt-10 pb-10 shadow-xl shadow-gray-200">
            
            {/* TELEFON RAQAMI INPUT (Yaxshilangan varianti) */}
            <View className="mb-6">
              <Text className="text-[11px] font-bold text-gray-500 uppercase tracking-[1.5px] mb-2.5 ml-1">
                Telefon raqami
              </Text>
              <View className="flex-row items-center bg-[#F1F5F9] rounded-[20px] px-5 py-4 border border-gray-100">
                <Text className="text-lg text-gray-900 mr-2 font-bold">+998</Text>
                {/* Formatlangan input */}
                <TextInputMask
                  type={'custom'}
                  options={{
                    mask: ' 99 999 99 99' // Rasmdagi kabi format
                  }}
                  value={phoneNumber}
                  onChangeText={setPhoneNumber}
                  keyboardType="phone-pad"
                  placeholder="90 123 45 67"
                  className="flex-1 text-lg text-gray-900"
                  placeholderTextColor="#9ca3af"
                />
              </View>
            </View>

            {/* PAROL INPUT */}
            <View className="mb-4">
              <Text className="text-[11px] font-bold text-gray-500 uppercase tracking-[1.5px] mb-2.5 ml-1">
                Parol
              </Text>
              <View className="flex-row items-center bg-[#F1F5F9] rounded-[20px] px-5 py-4 border border-gray-100">
                <TextInput 
                  placeholder="........"
                  secureTextEntry={secureText}
                  value={password}
                  onChangeText={setPassword}
                  className="flex-1 text-base text-gray-900"
                  placeholderTextColor="#9ca3af"
                />
                <TouchableOpacity onPress={() => setSecureText(!secureText)} activeOpacity={0.7}>
                  {secureText ? <Eye size={22} color="#9ca3af" /> : <EyeOff size={22} color="#9ca3af" />}
                </TouchableOpacity>
              </View>
            </View>

            {/* PAROLNI UNUTDINGIZMI? */}
            <TouchableOpacity className="items-end mb-10" activeOpacity={0.7}>
              <Text className="text-blue-700 font-semibold text-base">Parolni unutdingizmi?</Text>
            </TouchableOpacity>

            {/* KIRISH TUGMASI (Dizaynli) */}
            <TouchableOpacity 
              activeOpacity={0.8}
              onPress={handleLogin}
              className="bg-[#2563eb] rounded-[22px] py-5 flex-row items-center justify-center shadow-xl shadow-blue-500/40 mb-10"
            >
              <Text className="text-white font-bold text-lg mr-2">Kirish</Text>
              <ArrowRight size={22} color="white" />
            </TouchableOpacity>

            {/* YOKI bo'limi */}
            <View className="flex-row items-center mb-8">
              <View className="flex-1 h-[1px] bg-gray-200" />
              <Text className="mx-4 text-gray-400 font-bold text-[11px] uppercase tracking-wider">Yoki</Text>
              <View className="flex-1 h-[1px] bg-gray-200" />
            </View>

            {/* IJTIMOIY TARMOQLAR (Sodda) */}
            <View className="flex-row justify-center space-x-5 mb-12">
              <TouchableOpacity className="bg-gray-100 p-4 rounded-2xl border border-gray-200">
                <Text>Google Logo</Text> {/* Keyinchalik Google logotipini joylash uchun */}
              </TouchableOpacity>
              <TouchableOpacity className="bg-gray-100 p-4 rounded-2xl border border-gray-200">
                <Text>Apple Logo</Text>
              </TouchableOpacity>
            </View>

            {/* RO'YXATDAN O'TISHGA O'TISH */}
            <View className="mt-auto flex-row justify-center items-center">
              <Text className="text-gray-500 text-base">Yangi foydalanuvchimiz? </Text>
              <TouchableOpacity onPress={() => router.push('/(auth)/register')} activeOpacity={0.7}>
                <Text className="text-blue-700 text-base font-bold">Ro'yxatdan o'tish</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}