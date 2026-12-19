import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const PRIMARY = "#89361c";
const HORIZONTAL_PADDING = 20;

const BusinessInfo = () => {
  const router = useRouter();

  const [businessName, setBusinessName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [gst, setGst] = useState("");
  const [address, setAddress] = useState("");
  const [description, setDescription] = useState("");

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back("/index")}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={22}
              color="#000"
            />
          </TouchableOpacity>

          <View style={styles.headerCenter}>
            <Text style={styles.headerTitle}>
              Business Info
            </Text>

            <View style={styles.stepBadge}>
              <Text style={styles.stepText}>1/3</Text>
            </View>
          </View>

          <View style={{ width: 30 }} />
        </View>

        {/* Progress Bar */}
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Title */}
          <Text style={styles.title}>
            Tell us about your business
          </Text>

          <Text style={styles.subtitle}>
            Enter your details to create a vendor profile.
          </Text>

          {/* Business Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Business Name*
            </Text>

            <TextInput
              placeholder="e.g. Royal Tailors"
              placeholderTextColor="#999"
              style={styles.input}
              value={businessName}
              onChangeText={setBusinessName}
            />
          </View>

          {/* Owner Name */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Owner Name*
            </Text>

            <TextInput
              placeholder="Enter owner's full name"
              placeholderTextColor="#999"
              style={styles.input}
              value={ownerName}
              onChangeText={setOwnerName}
            />
          </View>

          {/* Phone */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Phone Number*
            </Text>

            <TextInput
              placeholder="+91 10-digit mobile number"
              placeholderTextColor="#999"
              style={styles.input}
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          {/* GST */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              GST Number (Optional)
            </Text>

            <TextInput
              placeholder="Enter 15-digit GSTIN"
              placeholderTextColor="#999"
              style={styles.input}
              value={gst}
              onChangeText={setGst}
            />
          </View>

          {/* Address */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Business Address*
            </Text>

            <TextInput
              placeholder="Complete shop/business address"
              placeholderTextColor="#999"
              style={[styles.input, styles.textArea]}
              multiline
              value={address}
              onChangeText={setAddress}
            />
          </View>

          {/* Category */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Business Category*
            </Text>

            <TouchableOpacity style={styles.dropdown}>
              <Text style={styles.dropdownText}>
                Tailoring
              </Text>

              <Ionicons
                name="chevron-down"
                size={18}
                color="#777"
              />
            </TouchableOpacity>
          </View>

          {/* Description */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Description
            </Text>

            <TextInput
              placeholder="Tell customers about your services, specialties, and experience..."
              placeholderTextColor="#999"
              style={[styles.input, styles.descriptionBox]}
              multiline
              textAlignVertical="top"
              value={description}
              onChangeText={setDescription}
            />
          </View>

          {/* Button */}
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push("/uploaddocuments")}
          >
            <Text style={styles.buttonText}>
              Next
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default BusinessInfo;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: Platform.OS === "android" ? 25 : 0,
  },

  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: Platform.OS === "ios" ? 10 : 15,
    paddingBottom: 12,
  },

  backButton: {
    padding: 4,
  },

  headerCenter: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111",
  },

  stepBadge: {
    backgroundColor: "#FCE8E1",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 20,
  },

  stepText: {
    color: PRIMARY,
    fontSize: 11,
    fontWeight: "600",
  },

  progressBar: {
    height: 3,
    backgroundColor: "#eee",
  },

  progressFill: {
    width: "33%",
    height: "100%",
    backgroundColor: "#1E88E5",
  },

  scrollContent: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 18,
    paddingBottom: 30,
  },

  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#111",
  },

  subtitle: {
    fontSize: 13,
    color: "#777",
    marginTop: 5,
    marginBottom: 25,
  },

  inputGroup: {
    marginBottom: 18,
  },

  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#222",
    marginBottom: 8,
  },

  input: {
    height: 52,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
    fontSize: 14,
    color: "#111",
  },

  textArea: {
    height: 90,
    paddingTop: 14,
  },

  dropdown: {
    height: 52,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  dropdownText: {
    fontSize: 14,
    color: "#333",
  },

  descriptionBox: {
    height: 110,
    paddingTop: 14,
  },

  button: {
    backgroundColor: PRIMARY,
    height: 54,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,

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
});