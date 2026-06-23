import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";
import Feather from "@expo/vector-icons/Feather";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Fontisto from "@expo/vector-icons/Fontisto";

export default function Home() {
  const cards = [
    {
      name: "Consult a PharmD",
      route: "/home",
      color: "bg-green-100",
      icon: <Ionicons name="home" size={24} color="black" />,
    },
    // {
    //   name: "Aushadhi",
    //   route: "/aushadhi",
    //   color: "bg-blue-100",
    //   icon: <Ionicons name="home" size={24} color="black" />,
    // },
    {
      name: "Suraksha",
      route: "/home",
      color: "bg-purple-100",
      icon: <Feather name="shield" size={24} color="black" />,
    },
    {
      name: "AI Health Assist",
      route: "/home",
      color: "bg-green-100",
      icon: <MaterialIcons name="health-and-safety" size={28} color="black" />,
    },
    {
      name: "Blood SOS",
      route: "/blood",
      color: "bg-red-100",
      icon: <Fontisto name="blood-drop" size={24} color="black" />,
    },
  ];
  return (
    <SafeAreaView className="flex-1">
      <View className="flex bg-green-500 p-4 rounded-2xl mx-6 my-5">
        <Text className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
          Hello,
        </Text>
        <Text className="text-xl sm:text-2xl md:text-3xl font-bold text-white">
          Amrit kumar
        </Text>
        <Text className="text-teal-50 text-sm sm:text-base">
          Your Companion in Crisis, Your Partner in Care.
        </Text>
      </View>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex bg-gray-100 h-screen ">
          <View className="flex flex-col items-center gap-6 px-2 mt-3">
            {cards.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => router.push(item.route as any)}
                className="w-[70%] bg-white rounded-xl p-6 items-center shadow"
                style={{
                  elevation: 4,
                  shadowColor: "#000",
                  shadowOpacity: 0.15,
                  shadowRadius: 4,
                }}
              >
                <View className={`${item.color} p-4 rounded-full`}>
                  {item.icon}
                </View>

                <Text className="font-bold text-slate-700 text-center mt-2">
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
