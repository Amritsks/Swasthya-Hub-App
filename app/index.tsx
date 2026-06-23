import {
  Image,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import "../global.css";
import { SafeAreaView } from "react-native-safe-area-context";
import Navbar from "@/components/Navbar";
import Shivang from "@/assets/images/Shivang.jpeg";
import Sachin from "@/assets/images/Sachin.jpeg";
import { Formik } from "formik";
import { useState } from "react";
import { loginSchema } from "@/schemas/loginSchema";
import Footer from "@/components/Footer";
import { router } from "expo-router";

export default function Index() {
  const doctors = [
    {
      name: "Dr. Shivang Mishra",
      title: "Doctor of Pharmacy (Pharm.D)",
      role: "Healthcare Consultant",
      image: Shivang,
      audits: "500+",
      rating: "90.2 %",
    },
    {
      name: "Dr. Sachin Kumar",
      title: "Doctor of Pharmacy (Pharm.D)",
      role: "Healthcare Consultant",
      image: Sachin,
      audits: "500+",
      rating: "90%",
    },
    {
      name: "Dr. Anurag Singh",
      title: "Doctor of Pharmacy (Pharm.D)",
      role: "Healthcare Consultant",
      image: Shivang,
      audits: "500+",
      rating: "90.3%",
    },
  ];

  const [isLogin, setIsLogin] = useState(true);
  function handleLogin() {
    alert("Login Button clicked");
  }
  return (
    <SafeAreaView className="bg-slate-50 flex-1">
      <Navbar />
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex flex-col gap-6  bg-blue-950 py-12 mt-1 p-2">
          <View className="flex flex-col gap-2">
            <Text className="text-sky-300 font-semibold  bg-sky-500/20 rounded-2xl px-4 py-1">
              India&apos;s First Pharm.D-Led Clinical Network
            </Text>
            <Text className="text-3xl text-white font-bold">
              Beyond supply.
            </Text>
            <Text className="text-3xl text-sky-400 font-bold">
              Clinical Partnership.
            </Text>
            <Text className="text-slate-300 leading-tight text-base">
              Stop just buying medicine. Start managing your health with expert
              oversight from Pharm.D professionals. We ensure every dose is
              safe, effective, and tailored to you.
            </Text>
            <View className=" flex flex-row mt-2 justify-between pl-2 pr-2">
              <TouchableOpacity className="flex items-center justify-center bg-sky-500 py-2 px-3 rounded-xl">
                <Text className="text-sm">Get Your Safety Audit</Text>
              </TouchableOpacity>
              <TouchableOpacity className="flex items-center justify-center border border-slate-500  py-2 px-3 rounded-xl">
                <Text className="text-sm text-white">Meet the Doctor</Text>
              </TouchableOpacity>
            </View>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex flex-row gap-2 ">
              {doctors.map((item, index) => (
                <View
                  key={index}
                  className="border p-2 flex flex-col gap-2 border-slate-700 rounded-xl"
                >
                  <View className="flex flex-row gap-2">
                    <Image
                      source={item.image}
                      resizeMode="contain"
                      className="w-20 h-20 rounded-full border border-sky-500"
                    />
                    <View className="flex flex-col">
                      <Text className="text-gray-400">{item.name}</Text>
                      <Text className="text-sm text-gray-400">
                        {item.title}
                      </Text>
                      <Text className="text-gray-400">{item.role}</Text>
                    </View>
                  </View>
                  <View className="flex gap-2">
                    <View className="flex flex-row justify-between  bg-slate-900/50 p-2">
                      <Text className="text-white">Clinical Audits</Text>
                      <Text className="pl-8 text-sky-400 font-bold">
                        {item.audits}
                      </Text>
                    </View>

                    <View className="flex flex-row justify-between bg-slate-900/50 p-2">
                      <Text className="text-white">Med-Safety rating</Text>
                      <Text className="pl-8 text-sky-400 font-bold">
                        {item.rating}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>
        <View className="flex flex-col items-center bg-slate-100 ">
          {isLogin ? (
            <Text className="font-semibold text-2xl p-2 ">Login Here</Text>
          ) : (
            <Text className="font-semibold text-2xl ">
              Complete The Account Setup
            </Text>
          )}

          <View className="flex items-center justify-center w-5/6">
            <Formik
              initialValues={{ email: "", phone: "", password: "" }}
              validationSchema={loginSchema}
              onSubmit={handleLogin}
            >
              {({
                handleChange,
                handleBlur,
                errors,
                values,
                touched,
                handleSubmit,
              }) => (
                <View className="w-full flex flex-col gap-3">
                  <View>
                    <Text className="text-lg text-slate-900 font-semibold">
                      Email
                    </Text>
                    <TextInput
                      keyboardType="email-address"
                      onChangeText={handleChange("email")}
                      value={values.email}
                      onBlur={handleBlur}
                      placeholder="Enter Email Address"
                      className="border w-full p-2 rounded-xl"
                    />
                    {touched.email && errors.email && (
                      <Text className="text-red-500 text-xs mb-2">
                        {errors.email}
                      </Text>
                    )}
                  </View>

                  <View>
                    <Text className="text-lg text-slate-900 font-semibold">
                      Phone Number
                    </Text>
                    <TextInput
                      onChangeText={handleChange("phone")}
                      value={values.phone}
                      onBlur={handleBlur}
                      placeholder="Enter Phone Number"
                      className="border w-full p-2 rounded-xl"
                    />
                    {touched.phone && errors.phone && (
                      <Text className="text-red-500 text-xs mb-2">
                        {errors.phone}
                      </Text>
                    )}
                  </View>

                  <View>
                    <Text className="text-lg text-slate-900 font-semibold">
                      Password
                    </Text>
                    <TextInput
                      secureTextEntry
                      onChangeText={handleChange("password")}
                      value={values.password}
                      onBlur={handleBlur}
                      placeholder="Enter Password"
                      className="border w-full p-2 rounded-xl"
                    />
                    {touched.email && errors.email && (
                      <Text className="text-red-500 text-xs mb-2">
                        {errors.email}
                      </Text>
                    )}
                  </View>
                  <TouchableOpacity
                    onPress={handleSubmit}
                    className="flex items-center  py-2 rounded-2xl bg-sky-400"
                  >
                    <Text className="text-2xl font-semibold text-white">
                      Login
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={()=> router.push("/home")}
                    className="flex items-center flex-row justify-center gap-1"
                  >
                    <Text>Allready a user?</Text>
                    <Text className=" underline">SignUp</Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
          </View>
        </View>
        <View className="bg-sky-600 py-4 text-center text-white flex items-center mt-4">
          <Text className="text-xl font-semibold text-white">
            Ready for a safer healthcare journey?
          </Text>
          <Text className="text-sky-100 text-center ">
            Upload your prescription for a complimentary Clinical Safety Audit
            by our Pharm.D team.
          </Text>
        </View>
        <Footer/>
      </ScrollView>
    </SafeAreaView>
  );
}
