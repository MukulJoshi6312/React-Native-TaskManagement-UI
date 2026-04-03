// import React, { useState } from "react";
// import {
//   Alert,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from "react-native";

// export default function Index() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = () => {
//     if (email && password) {
//       Alert.alert("Success!", `Welcome ${email}!`);
//     } else {
//       Alert.alert("Error", "Please fill in all fields");
//     }
//   };

//   return (
//     <View style={styles.container}>
//       {/* Background Gradient Effect */}
//       <View style={styles.bgCircle1} />
//       <View style={styles.bgCircle2} />

//       {/* Login Card */}
//       <View style={styles.card}>
//         {/* Header */}
//         <View style={styles.header}>
//           <Text style={styles.title}>Welcome Back</Text>
//           <Text style={styles.subtitle}>Sign in to continue</Text>
//         </View>

//         {/* Email Input */}
//         <View style={styles.inputContainer}>
//           <Text style={styles.label}>Email</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="your.email@example.com"
//             placeholderTextColor="#A0A0A0"
//             value={email}
//             onChangeText={setEmail}
//             keyboardType="email-address"
//             autoCapitalize="none"
//           />
//         </View>

//         {/* Password Input */}
//         <View style={styles.inputContainer}>
//           <Text style={styles.label}>Password</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="Enter your password"
//             placeholderTextColor="#A0A0A0"
//             value={password}
//             onChangeText={setPassword}
//             secureTextEntry={true}
//           />
//         </View>

//         {/* Forgot Password Link */}
//         <TouchableOpacity
//           style={styles.forgotPassword}
//           onPress={() => Alert.alert("Forgot Password", "Reset link sent!")}
//         >
//           <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
//         </TouchableOpacity>

//         {/* Login Button */}
//         <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
//           <Text style={styles.loginButtonText}>Login</Text>
//         </TouchableOpacity>

//         {/* Sign Up Link */}
//         <View style={styles.signupContainer}>
//           <Text style={styles.signupText}>Don't have an account? </Text>
//           <TouchableOpacity
//             onPress={() => Alert.alert("Sign Up", "Coming soon!")}
//           >
//             <Text style={styles.signupLink}>Sign Up</Text>
//           </TouchableOpacity>
//         </View>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#F5F7FA",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//   },
//   bgCircle1: {
//     position: "absolute",
//     width: 300,
//     height: 300,
//     borderRadius: 150,
//     backgroundColor: "#6C63FF",
//     opacity: 0.1,
//     top: -100,
//     right: -100,
//   },
//   bgCircle2: {
//     position: "absolute",
//     width: 250,
//     height: 250,
//     borderRadius: 125,
//     backgroundColor: "#FF6584",
//     opacity: 0.1,
//     bottom: -80,
//     left: -80,
//   },
//   card: {
//     width: "100%",
//     maxWidth: 400,
//     backgroundColor: "#FFFFFF",
//     borderRadius: 24,
//     padding: 30,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: 10 },
//     shadowOpacity: 0.1,
//     shadowRadius: 20,
//     elevation: 10,
//   },
//   header: {
//     marginBottom: 30,
//     alignItems: "center",
//   },
//   title: {
//     fontSize: 32,
//     fontWeight: "800",
//     color: "#1A1A1A",
//     marginBottom: 8,
//   },
//   subtitle: {
//     fontSize: 16,
//     color: "#666",
//     fontWeight: "400",
//   },
//   inputContainer: {
//     marginBottom: 20,
//   },
//   label: {
//     fontSize: 14,
//     fontWeight: "600",
//     color: "#333",
//     marginBottom: 8,
//   },
//   input: {
//     backgroundColor: "#F8F9FA",
//     borderRadius: 12,
//     padding: 16,
//     fontSize: 16,
//     color: "#1A1A1A",
//     borderWidth: 2,
//     borderColor: "#E8E8E8",
//   },
//   forgotPassword: {
//     alignSelf: "flex-end",
//     marginBottom: 24,
//   },
//   forgotPasswordText: {
//     color: "#6C63FF",
//     fontSize: 14,
//     fontWeight: "600",
//   },
//   loginButton: {
//     backgroundColor: "#6C63FF",
//     borderRadius: 12,
//     padding: 18,
//     alignItems: "center",
//     shadowColor: "#6C63FF",
//     shadowOffset: { width: 0, height: 6 },
//     shadowOpacity: 0.3,
//     shadowRadius: 10,
//     elevation: 8,
//   },
//   loginButtonText: {
//     color: "#FFFFFF",
//     fontSize: 18,
//     fontWeight: "700",
//   },
//   signupContainer: {
//     flexDirection: "row",
//     justifyContent: "center",
//     marginTop: 24,
//   },
//   signupText: {
//     color: "#666",
//     fontSize: 14,
//   },
//   signupLink: {
//     color: "#6C63FF",
//     fontSize: 14,
//     fontWeight: "700",
//   },
// });

import DateSelector from "@/components/DateSelector";
import FilterTabs from "@/components/FilterTabs";
import Header from "@/components/Header";
import TaskCard from "@/components/TaskCard";
import Colors from "@/constants/Colors";
import { FilterOptions, TASKS } from "@/constants/tasks";
import { StatusBar } from "expo-status-bar";
import React, { useState } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const Index = () => {
  const insets = useSafeAreaInsets();
  const [activeFilter, setActiveFilter] = useState<FilterOptions>("All");

  const getFilteredTasks = () => {
    if (activeFilter === "All") return TASKS;

    // Map filter options to task status values
    const statusMap = {
      "To do": "To-do",
      "In Progress": "In Progress",
      Completed: "Done",
    };

    const statusToMatch = statusMap[activeFilter] || activeFilter;
    return TASKS.filter((task) => task.status === statusToMatch);
  };

  const filteredTasks = getFilteredTasks();

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <StatusBar style="light" />
      <FlatList
        data={filteredTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <TaskCard task={item} />}
        ListHeaderComponent={
          <>
            {/* header */}
            <Header />
            {/* dateselector */}
            <DateSelector />
            {/* filterTabs */}
            <FilterTabs selected={activeFilter} onSelect={setActiveFilter} />
          </>
        }
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  list: {
    // paddingHorizontal: 20,
    paddingBottom: 24,
  },
});
