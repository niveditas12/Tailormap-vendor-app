import { useRouter } from "expo-router";
import { useEffect } from "react";
import {
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const PRIMARY = "#89361c";
const HORIZONTAL_PADDING = 20;

const Index = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/businessinfo");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Top Image Card */}
        <View style={styles.imageCard}>
          <Image
            source={require("../../assets/images/logo.png")}
            style={styles.mainImage}
            resizeMode="contain"
          />
        </View>

        {/* Heading */}
        <Text style={styles.heading}>
          Grow Your Business with TailorMap
        </Text>

        {/* Features */}
        <View style={styles.featureContainer}>
          <View style={styles.featureRow}>
            <View style={styles.iconCircle}>
              <Text style={styles.icon}>↗</Text>
            </View>

            <Text style={styles.featureText}>
              Get more customers
            </Text>
          </View>

          <View style={styles.featureRow}>
            <View style={styles.iconCircle}>
              <Text style={styles.icon}>✉</Text>
            </View>

            <Text style={styles.featureText}>
              Receive direct enquiries
            </Text>
          </View>

          <View style={styles.featureRow}>
            <View style={styles.iconCircle}>
              <Text style={styles.icon}>▣</Text>
            </View>

            <Text style={styles.featureText}>
              Manage leads easily
            </Text>
          </View>
        </View>

        {/* Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push("/businessinfo")}
        >
          <Text style={styles.buttonText}>
            Register Now
          </Text>
        </TouchableOpacity>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Already registered?
          </Text>

          <TouchableOpacity
            onPress={() => router.push("/businessinfo")}
          >
            <Text style={styles.loginText}> Login</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default Index;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? 25 : 0,
  },

  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: Platform.OS === "ios" ? 10 : 20,
  },

  imageCard: {
   
    height: 200,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },

  mainImage: {
    width: "90%",
    height: "90%",
  },

  heading: {
    fontSize: 25,
    fontWeight: "700",
    color: "#111",
    lineHeight: 30,
  },

  featureContainer: {
    marginTop: 30,
  },

  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 22,
  },

  iconCircle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: "#F3F0F8",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },

  icon: {
    fontSize: 16,
    color: PRIMARY,
    fontWeight: "700",
  },

  featureText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },

  button: {
    backgroundColor: PRIMARY,
    height: 54,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 35,

    shadowColor: PRIMARY,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 22,
  },

  footerText: {
    color: "#888",
    fontSize: 14,
  },

  loginText: {
    color: PRIMARY,
    fontSize: 14,
    fontWeight: "700",
  },
});