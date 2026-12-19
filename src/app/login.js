import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const LoginScreen = () => {
  const router = useRouter();
  const [mobile, setMobile] = useState("");

  const handleBack = () => {
    router.back();
  };

  const handleSendOTP = () => {
    if (mobile.length === 10) {
      router.push("/otp");
    } else {
      alert("Please enter a valid 10-digit mobile number");
    }
  };

  const handleSignUp = () => {
    router.push("/register");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={20} color="#222" />
        </TouchableOpacity>

        {/* Heading */}
        <View style={styles.headerContainer}>
          <Text style={styles.heading}>Welcome Back</Text>

          <Text style={styles.subHeading}>
            Log in to manage your vendor profile and{"\n"}
            view enquiries.
          </Text>
        </View>

        {/* Mobile Number */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Mobile Number</Text>

          <View style={styles.inputWrapper}>
            {/* Country Code */}
            <View style={styles.countryBox}>
              <Text style={styles.flag}>🇮🇳</Text>
              <Text style={styles.code}>+91</Text>
            </View>

            {/* Input */}
            <TextInput
              value={mobile}
              onChangeText={setMobile}
              placeholder="Enter your mobile number"
              placeholderTextColor="#A0A0A0"
              keyboardType="phone-pad"
              style={styles.input}
              maxLength={10}
            />
          </View>
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.button} onPress={handleSendOTP}>
          <Text style={styles.buttonText}>Send OTP</Text>
          <Ionicons
            name="arrow-forward"
            size={18}
            color="#fff"
            style={{ marginLeft: 8 }}
          />
        </TouchableOpacity>

        {/* Bottom Text */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account?</Text>
          <TouchableOpacity onPress={handleSignUp}>
            <Text style={styles.registerText}>
              Register as a Vendor <Text style={styles.signUp}>Sign Up</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F6F6",
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },

  backButton: {
    marginTop: 10,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#EFEFEF",
    justifyContent: "center",
    alignItems: "center",
  },

  headerContainer: {
    marginTop: 35,
  },

  heading: {
    fontSize: 38,
    fontWeight: "700",
    color: "#111827",
  },

  subHeading: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 22,
    color: "#9CA3AF",
  },

  inputSection: {
    marginTop: 40,
  },

  label: {
    fontSize: 13,
    fontWeight: "500",
    color: "#111827",
    marginBottom: 10,
  },

  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },

  countryBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 10,
    height: 50,
    marginRight: 8,
  },

  flag: {
    fontSize: 16,
    marginRight: 5,
  },

  code: {
    fontSize: 14,
    color: "#111827",
    fontWeight: "500",
  },

  input: {
    flex: 1,
    height: 50,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 14,
    color: "#111827",
  },

  button: {
    marginTop: 40,
    marginBottom: 20,
    height: 54,
    borderRadius: 10,
    backgroundColor: "#9B3F1D",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "row",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },

  footer: {
    alignItems: "center",
    marginTop: 20,
    marginBottom: 20,
  },

  footerText: {
    fontSize: 12,
    color: "#B0B0B0",
  },

  registerText: {
    marginTop: 18,
    fontSize: 13,
    color: "#9CA3AF",
  },

  signUp: {
    color: "#9B3F1D",
    fontWeight: "600",
  },
});

export default LoginScreen;