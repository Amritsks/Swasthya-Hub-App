import { View, Text, Image } from "react-native";
import React from "react";
import logo from "@/assets/images/nlogo.jpg";
export default function Navbar() {
  return (
    <View className="h-14 w-full bg-slate-300 mt-1 justify-center pl-2">
      <View className="flex-row items-center gap-3">
        <Image source={logo} className="w-10 h-10 rounded-full" resizeMode="cover"/>
        <Text className="">Svasthya Hub </Text>
      </View>
    </View>
  );
}
