import { Feather, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const UnderReviewScreen = () => {
  const router = useRouter();

  const handleClose = () => {
    router.back();
  };

  const handleGuestExplore = () => {
    // Navigate to login screen as guest
    router.replace("/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Close Button */}
        <TouchableOpacity style={styles.closeBtn} onPress={handleClose}>
          <Ionicons name="close" size={20} color="#444" />
        </TouchableOpacity>

        {/* Image Box */}
        <View style={styles.imageWrapper}>
          <View style={styles.cardIcon}>
            <Feather name="clipboard" size={55} color="#7B6BCF" />
          </View>
        </View>

        {/* Heading */}
        <Text style={styles.title}>Your profile is{"\n"}under review</Text>

        {/* Description */}
        <Text style={styles.description}>
          Thank you for joining TailorMap. We will{"\n"}
          notify you once your account is approved.
        </Text>

        {/* Estimated Time Box */}
        <View style={styles.timeBox}>
          <View style={styles.timeIcon}>
            <Ionicons name="time-outline" size={16} color="#C96D4E" />
          </View>

          <View style={styles.timeContent}>
            <Text style={styles.timeTitle}>Estimated Time</Text>
            <Text style={styles.timeText}>
              Usually takes 24-48 working hours
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Button */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity style={styles.button} onPress={handleGuestExplore}>
          <Text style={styles.buttonText}>Explore App as Guest</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F6F6",
  },

  scrollContent: {
    alignItems: "center",
    paddingHorizontal: 20,
    paddingBottom: 120,
  },

  closeBtn: {
    alignSelf: "flex-end",
    marginTop: 10,
    marginBottom: 20,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#ECECEC",
    justifyContent: "center",
    alignItems: "center",
  },

  imageWrapper: {
    marginTop: 40,
    marginBottom: 40,
  },

  cardIcon: {
    width: 110,
    height: 110,
    backgroundColor: "#EAEAEA",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 6,
  },

  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#111827",
    textAlign: "center",
    lineHeight: 38,
    marginBottom: 8,
  },

  description: {
    marginTop: 16,
    fontSize: 14,
    color: "#9CA3AF",
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 40,
  },

  timeBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F1F1",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    width: "100%",
  },

  timeIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#FFF3EE",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  timeContent: {
    flex: 1,
  },

  timeTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111827",
  },

  timeText: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 2,
  },

  buttonWrapper: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
  },

  button: {
    backgroundColor: "#9E431F",
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: "center",
    width: "100%",
  },

  buttonText: {
    color: "#FFF",
    fontSize: 15,
    fontWeight: "600",
  },
});

export default UnderReviewScreen;