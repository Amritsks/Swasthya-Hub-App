import {
  View,
  Text,
  ScrollView,
  TextInput,
  TouchableOpacity,
} from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { Formik } from "formik";
import { signUpSchema } from "@/schemas/signupSchema";
import { router } from "expo-router";

export default function index() {
  async function handleSignup() {
    alert("SignUp Button Clicked");
  }
  return (
    <SafeAreaView className="bg-slate-50 flex-1">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View className="flex items-center py-10">
          <Text className="text-2xl font-semibold">
            Complete The Account Setup
          </Text>
          <View className="flex items-center w-full justify-center py-4">
            <Formik
              initialValues={{
                name: "",
                email: "",
                phone: "",
                age: "",
                bloodgroup: "",
                password: "",
              }}
              validationSchema={signUpSchema}
              onSubmit={handleSignup}
            >
              {({
                handleChange,
                handleBlur,
                values,
                errors,
                touched,
                handleSubmit,
              }) => (
                <View className="w-3/4 flex flex-col gap-3">
                  <View>
                    <Text className="text-lg text-slate-900 font-semibold">
                      Name
                    </Text>
                    <TextInput
                      keyboardType="default"
                      onChangeText={handleChange("name")}
                      value={values.name}
                      onBlur={handleBlur}
                      placeholder="Enter Name"
                      className="border w-full p-2 rounded-xl"
                    />
                    {touched.name && errors.name && (
                      <Text className="bg-red-500 text-xs mb-2">
                        {errors.name}
                      </Text>
                    )}
                  </View>
                  <View>
                    <Text className="text-lg text-slate-900 font-semibold">
                      Blood Group
                    </Text>
                    <TextInput
                      keyboardType="default"
                      onChangeText={handleChange("bloodgroup")}
                      value={values.bloodgroup}
                      onBlur={handleBlur}
                      placeholder="Enter Blood Group. Ex:(A+, B-)"
                      className="border w-full p-2 rounded-xl"
                    />
                    {touched.bloodgroup && errors.bloodgroup && (
                      <Text className="bg-red-500 text-xs mb-2">
                        {errors.bloodgroup}
                      </Text>
                    )}
                  </View>
                  <View>
                    <Text className="text-lg text-slate-900 font-semibold">
                      Age
                    </Text>
                    <TextInput
                      keyboardType="numeric"
                      onChangeText={handleChange("age")}
                      value={values.age}
                      onBlur={handleBlur}
                      placeholder="Enter age"
                      className="border w-full p-2 rounded-xl"
                    />
                    {touched.age && errors.age && (
                      <Text className="bg-red-500 text-xs mb-2">
                        {errors.age}
                      </Text>
                    )}
                  </View>
                  <View>
                    <Text className="text-lg text-slate-900 font-semibold">
                      Email
                    </Text>
                    <TextInput
                      keyboardType="email-address"
                      onChangeText={handleChange("email")}
                      value={values.email}
                      onBlur={handleBlur}
                      placeholder="Enter email"
                      className="border w-full p-2 rounded-xl"
                    />
                    {touched.email && errors.email && (
                      <Text className="bg-red-500 text-xs mb-2">
                        {errors.email}
                      </Text>
                    )}
                  </View>
                  <View>
                    <Text className="text-lg text-slate-900 font-semibold">
                      Phone Number
                    </Text>
                    <TextInput
                      keyboardType="numeric"
                      onChangeText={handleChange("phone")}
                      value={values.phone}
                      onBlur={handleBlur}
                      placeholder="Enter phone"
                      className="border w-full p-2 rounded-xl"
                    />
                    {touched.phone && errors.phone && (
                      <Text className="bg-red-500 text-xs mb-2">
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
                      placeholder="Enter password"
                      className="border w-full p-2 rounded-xl"
                    />
                    {touched.password && errors.password && (
                      <Text className="bg-red-500 text-xs mb-2">
                        {errors.password}
                      </Text>
                    )}
                  </View>
                  <TouchableOpacity
                    onPress={handleSubmit}
                    className="flex items-center  py-2 rounded-2xl bg-sky-400"
                  >
                    <Text className="text-2xl font-semibold text-white">
                      Signup
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => router.push("/")}
                    className="flex items-center flex-row justify-center gap-1"
                  >
                    <Text>Allready a user?</Text>
                    <Text className=" underline">Login</Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
          </View>
        </View>
        <View className="m-3 p-3 rounded-md bg-red-200">
          <Text className="font-semibold">
            **Note: Please Complete the Profile After Making An Account
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
