import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  KeyboardAvoidingView, 
  Platform 
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Car, User, Phone, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react-native';
import { useRouter } from 'expo-router';


export default function RegisterScreen() {
  const router = useRouter();
  const [secureText, setSecureText] = useState(true);

  return (
    <View className="flex-1 bg-white">
      <StatusBar style="light" />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'} 
        className="flex-1"
      >
        <ScrollView 
          contentContainerStyle={{ flexGrow: 1 }} 
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          
          {/* 1. Tepa qism: Gradient va Sarlavha */}
          <LinearGradient
            colors={['#2563eb', '#1d4ed8']}
            className="h-80 px-8 pt-16 pb-12 rounded-b-[45px] justify-between"
          >
            <View className="flex-row items-center">
              <View className="bg-white/20 p-2.5 rounded-2xl mr-3">
                <Car color="white" size={24} />
              </View>
              <Text className="text-white font-bold text-xl tracking-tight">Avto Test</Text>
            </View>
            
            <View className="mb-4">
              <Text className="text-white text-5xl font-black leading-[55px]">
                Ro'yxatdan{"\n"}o'tish
              </Text>
            </View>
          </LinearGradient>

          {/* 2. Pastki qism: Form elementlari */}
          <View className="flex-1 bg-white px-8 pt-10 pb-10">
            
            <Text className="text-gray-500 text-lg mb-8 font-medium">
              Yangi hisob yarating va{"\n"}o'rganishni boshlang.
            </Text>

            {/* ISM VA FAMILIYA INPUT */}
            <View className="mb-6">
              <Text className="text-[10px] font-black text-gray-400 uppercase tracking-[2px] mb-2 ml-1">
                Ism va Familiya
              </Text>
              <View className="flex-row items-center bg-gray-100 rounded-[22px] px-5 py-4 border border-gray-200/50">
                <User size={20} color="#9ca3af" className="mr-3" />
                <TextInput 
                  placeholder="Ismingizni kiriting"
                  className="flex-1 text-base text-gray-900"
                  placeholderTextColor="#9ca3af"
                />
              </View>
            </View>

            {/* TELEFON RAQAMI INPUT */}
            <View className="mb-6">
              <Text className="text-[10px] font-black text-gray-400 uppercase tracking-[2px] mb-2 ml-1">
                Telefon raqami
              </Text>
              <View className="flex-row items-center bg-gray-100 rounded-[22px] px-5 py-4 border border-gray-200/50">
                <Phone size={20} color="#9ca3af" className="mr-3" />
                <Text className="text-base text-gray-900 mr-2 font-bold">+998</Text>
                <TextInput 
                  placeholder="00 000 00 00"
                  keyboardType="phone-pad"
                  className="flex-1 text-base text-gray-900"
                  placeholderTextColor="#9ca3af"
                  maxLength={9}
                />
              </View>
            </View>

            {/* PAROL INPUT */}
            <View className="mb-8">
              <Text className="text-[10px] font-black text-gray-400 uppercase tracking-[2px] mb-2 ml-1">
                Parol
              </Text>
              <View className="flex-row items-center bg-gray-100 rounded-[22px] px-5 py-4 border border-gray-200/50">
                <Lock size={20} color="#9ca3af" className="mr-3" />
                <TextInput 
                  placeholder="........"
                  secureTextEntry={secureText}
                  className="flex-1 text-base text-gray-900"
                  placeholderTextColor="#9ca3af"
                />
                <TouchableOpacity onPress={() => setSecureText(!secureText)}>
                  {secureText ? <Eye size={20} color="#9ca3af" /> : <EyeOff size={20} color="#9ca3af" />}
                </TouchableOpacity>
              </View>
            </View>

            {/* ASOSIY TUGMA */}
            <TouchableOpacity 
              activeOpacity={0.8}
              onPress={() => router.replace('/(tabs)')}
              className="bg-[#2563eb] rounded-[22px] py-5 flex-row items-center justify-center shadow-xl shadow-blue-500/40"
            >
              <Text className="text-white font-bold text-lg mr-2">Ro'yxatdan o'tish</Text>
              <ArrowRight size={20} color="white" />
            </TouchableOpacity>

            {/* LINK: KIRISHGA O'TISH */}
            <View className="mt-10 flex-row justify-center items-center">
              <Text className="text-gray-500 text-base">Hisobingiz bormi? </Text>
              <TouchableOpacity onPress={() => router.back()}>
                <Text className="text-[#2563eb] text-base font-bold">Kirish</Text>
              </TouchableOpacity>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}