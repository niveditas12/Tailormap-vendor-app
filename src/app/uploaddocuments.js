import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Platform,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const PRIMARY = "#89361c";
const HORIZONTAL_PADDING = 20;

const UploadDocuments = () => {
  const router = useRouter();

  const handleSubmit = () => {
    // Here you can add logic to save uploaded documents
    // Then navigate to underreview screen
    router.push("/underreview");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() => router.back()}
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
              Upload Documents
            </Text>

            <View style={styles.stepBadge}>
              <Text style={styles.stepText}>2/3</Text>
            </View>
          </View>

          <View style={{ width: 30 }} />
        </View>

        {/* Progress */}
        <View style={styles.progressBar}>
          <View style={styles.progressFill} />
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Title */}
          <Text style={styles.title}>
            Verification Documents
          </Text>

          <Text style={styles.subtitle}>
            Upload clear photos or PDFs to get your
            business verified.
          </Text>

          {/* Info Card */}
          <View style={styles.infoCard}>
            <Ionicons
              name="shield-checkmark-outline"
              size={18}
              color="#B42318"
            />

            <Text style={styles.infoText}>
              Your documents are securely stored and
              only used for verification purposes to
              build trust with customers.
            </Text>
          </View>

          {/* Uploaded File */}
          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>
                ID Proof (Aadhar / PAN)
              </Text>

              <Text style={styles.required}>
                Required
              </Text>
            </View>

            <View style={styles.uploadedBox}>
              <View style={styles.fileLeft}>
                <View style={styles.fileIcon}>
                  <Ionicons
                    name="checkmark"
                    size={14}
                    color="#16A34A"
                  />
                </View>

                <View>
                  <Text style={styles.fileName}>
                    aadhaar_card_front.jpg
                  </Text>

                  <Text style={styles.fileSize}>
                    1.2 MB • Uploaded
                  </Text>
                </View>
              </View>

              <Ionicons
                name="trash-outline"
                size={18}
                color="#999"
              />
            </View>
          </View>

          {/* Upload Box 1 */}
          <View style={styles.inputGroup}>
            <View style={styles.labelRow}>
              <Text style={styles.label}>
                Business Proof (GST / Registration)
              </Text>

              <Text style={styles.required}>
                Required
              </Text>
            </View>

            <TouchableOpacity style={styles.uploadBox}>
              <View style={styles.uploadIcon}>
                <Ionicons
                  name="cloud-upload-outline"
                  size={20}
                  color={PRIMARY}
                />
              </View>

              <Text style={styles.uploadTitle}>
                Tap to upload or browse
              </Text>

              <Text style={styles.uploadSubtext}>
                Supported: JPG, PNG, PDF (Max 5MB)
              </Text>
            </TouchableOpacity>
          </View>

          {/* Upload Box 2 */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>
              Address Proof (Utility Bill / Rent
              Agreement)
            </Text>

            <TouchableOpacity style={styles.uploadBox}>
              <View style={styles.uploadIcon}>
                <Ionicons
                  name="cloud-upload-outline"
                  size={20}
                  color={PRIMARY}
                />
              </View>

              <Text style={styles.uploadTitle}>
                Tap to upload or browse
              </Text>

              <Text style={styles.uploadSubtext}>
                Supported: JPG, PNG, PDF (Max 5MB)
              </Text>
            </TouchableOpacity>
          </View>

          {/* Button */}
          <TouchableOpacity
            style={styles.button}
            onPress={handleSubmit}
          >
            <Text style={styles.buttonText}>
              Submit For Review
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default UploadDocuments;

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
    width: "66%",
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
    marginBottom: 20,
    lineHeight: 20,
  },

  infoCard: {
    backgroundColor: "#FFF4ED",
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 24,
  },

  infoText: {
    flex: 1,
    fontSize: 12,
    color: "#B42318",
    lineHeight: 18,
  },

  inputGroup: {
    marginBottom: 22,
  },

  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#222",
    flex: 1,
  },

  required: {
    fontSize: 11,
    color: "#EF4444",
    fontWeight: "600",
  },

  uploadedBox: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 14,
    backgroundColor: "#F9FAFB",
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  fileLeft: {
    flexDirection: "row",
    alignItems: "center",
  },

  fileIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#DCFCE7",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  fileName: {
    fontSize: 13,
    fontWeight: "600",
    color: "#111",
  },

  fileSize: {
    fontSize: 11,
    color: "#888",
    marginTop: 2,
  },

  uploadBox: {
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#D1D5DB",
    borderRadius: 14,
    backgroundColor: "#FAFAFA",
    height: 130,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  uploadIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#FFF4ED",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  uploadTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },

  uploadSubtext: {
    fontSize: 11,
    color: "#999",
    marginTop: 5,
    textAlign: "center",
  },

  button: {
    backgroundColor: PRIMARY,
    height: 54,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,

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