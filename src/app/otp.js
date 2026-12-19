import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const OtpScreen = () => {
  const router = useRouter();
  const [otp, setOtp] = useState(["4", "8", "2", ""]);
  const inputRefs = useRef([]);

  const handleBack = () => {
    router.back();
  };

  const handleChange = (text, index) => {
    if (/^[0-9]?$/.test(text)) {
      const updatedOtp = [...otp];
      updatedOtp[index] = text;
      setOtp(updatedOtp);

      // Move Next
      if (text && index < 3) {
        inputRefs.current[index + 1].focus();
      }
    }
  };

  const handleVerify = () => {
    const enteredOtp = otp.join("");
    if (enteredOtp.length === 4) {
      router.push("/dashboard");
    } else {
      alert("Please enter complete OTP");
    }
  };

  const handleChangeNumber = () => {
    router.back();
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

        {/* Header */}
        <View style={styles.headerContainer}>
          <Text style={styles.heading}>Verify Mobile Number</Text>

          <Text style={styles.subHeading}>
            Enter the 4-digit code sent to +91 98765{"\n"}
            43210 to continue managing your vendor{"\n"}
            profile.
          </Text>
        </View>

        {/* OTP */}
        <View style={styles.otpSection}>
          <Text style={styles.label}>OTP Code</Text>

          <View style={styles.otpContainer}>
            {otp.map((digit, index) => (
              <TextInput
                key={index}
                ref={(ref) => (inputRefs.current[index] = ref)}
                value={digit}
                onChangeText={(text) => handleChange(text, index)}
                keyboardType="number-pad"
                maxLength={1}
                style={[
                  styles.otpInput,
                  digit && styles.filledInput,
                ]}
              />
            ))}
          </View>

          {/* Resend */}
          <View style={styles.resendRow}>
            <Text style={styles.timerText}>Resend code in 00:24</Text>

            <TouchableOpacity>
              <Text style={styles.resendText}>Resend OTP</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Verify Button */}
        <TouchableOpacity style={styles.button} onPress={handleVerify}>
          <Text style={styles.buttonText}>Verify</Text>

          <Ionicons
            name="arrow-forward"
            size={18}
            color="#fff"
            style={{ marginLeft: 8 }}
          />
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Wrong mobile number?</Text>

          <TouchableOpacity onPress={handleChangeNumber}>
            <Text style={styles.changeText}>
              Change number <Text style={styles.editText}>Edit</Text>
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
    marginTop: 40,
  },

  heading: {
    fontSize: 36,
    fontWeight: "700",
    color: "#111827",
  },

  subHeading: {
    marginTop: 12,
    fontSize: 14,
    lineHeight: 22,
    color: "#9CA3AF",
  },

  otpSection: {
    marginTop: 40,
  },

  label: {
    fontSize: 13,
    fontWeight: "500",
    color: "#111827",
    marginBottom: 16,
  },

  otpContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  otpInput: {
    width: 64,
    height: 64,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    textAlign: "center",
    fontSize: 28,
    fontWeight: "600",
    color: "#111827",
  },

  filledInput: {
    borderColor: "#9B3F1D",
    borderWidth: 1.5,
  },

  resendRow: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  timerText: {
    fontSize: 12,
    color: "#B0B0B0",
  },

  resendText: {
    fontSize: 12,
    color: "#9B3F1D",
    fontWeight: "600",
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

  changeText: {
    marginTop: 18,
    fontSize: 13,
    color: "#9CA3AF",
  },

  editText: {
    color: "#9B3F1D",
    fontWeight: "600",
  },
});

export default OtpScreen;