import { Feather, Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const ProfileScreen = () => {
  const router = useRouter();

  const handleBack = () => {
    router.back();
  };

  const handleSaveChanges = () => {
    // Save profile changes logic here
    router.back();
  };

  const handleCameraClick = () => {
    // Handle banner image upload
    console.log("Change banner image");
  };

  const handleProfileCameraClick = () => {
    // Handle profile image upload
    console.log("Change profile image");
  };

  const handleAddService = () => {
    // Handle add service
    console.log("Add new service");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={handleBack}>
          <Ionicons name="chevron-back" size={20} color="#5B2C1A" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Manage Profile</Text>

        <View style={{ width: 32 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 30 }}
      >
        {/* Banner */}
        <View style={styles.bannerContainer}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b",
            }}
            style={styles.bannerImage}
          />

          {/* Camera Icon */}
          <TouchableOpacity style={styles.cameraBtn} onPress={handleCameraClick}>
            <Feather name="camera" size={15} color="#fff" />
          </TouchableOpacity>

          {/* Profile Image */}
          <View style={styles.profileWrapper}>
            <Image
              source={{
                uri: "https://i.pravatar.cc/150?img=12",
              }}
              style={styles.profileImage}
            />

            <TouchableOpacity style={styles.smallCamera} onPress={handleProfileCameraClick}>
              <Feather name="camera" size={11} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Business Information */}
        <Text style={styles.sectionTitle}>Business Information</Text>

        {/* Business Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Business Name</Text>

          <TextInput
            value="Elite Stitches"
            style={styles.input}
            placeholder="Business Name"
            placeholderTextColor="#A0A0A0"
          />
        </View>

        {/* Owner Name */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Owner Name</Text>

          <TextInput
            value="Rajesh Kumar"
            style={styles.input}
            placeholder="Owner Name"
            placeholderTextColor="#A0A0A0"
          />
        </View>

        {/* Phone */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Phone Number</Text>

          <View style={styles.phoneWrapper}>
            <TextInput
              value="+91 98765 43210"
              style={styles.phoneInput}
              placeholder="Phone Number"
              placeholderTextColor="#A0A0A0"
              editable={false}
            />

            <Ionicons
              name="lock-closed-outline"
              size={16}
              color="#B0B0B0"
            />
          </View>
        </View>

        {/* Description */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Description</Text>

          <TextInput
            multiline
            textAlignVertical="top"
            value="Premium custom tailoring and boutique services for men and women. We specialize in bridal wear, suits, and ethnic alterations."
            style={styles.textArea}
          />
        </View>

        {/* Services */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Services Offered</Text>

          <View style={styles.tagsContainer}>
            <View style={styles.tag}>
              <Text style={styles.tagText}>Bridal Wear</Text>
              <Ionicons name="close" size={12} color="#7E22CE" />
            </View>

            <View style={styles.tag}>
              <Text style={styles.tagText}>Men's Suits</Text>
              <Ionicons name="close" size={12} color="#7E22CE" />
            </View>

            <View style={styles.tag}>
              <Text style={styles.tagText}>Embroidery</Text>
              <Ionicons name="close" size={12} color="#7E22CE" />
            </View>
          </View>

          <TouchableOpacity style={styles.addServiceBtn} onPress={handleAddService}>
            <Ionicons name="add" size={14} color="#9CA3AF" />
            <Text style={styles.addServiceText}>Add Service</Text>
          </TouchableOpacity>
        </View>

        {/* Location & Legal */}
        <Text style={styles.sectionTitle}>Location & Legal</Text>

        {/* Address */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Business Address</Text>

          <TextInput
            multiline
            textAlignVertical="top"
            value="123, Fashion Street, Indiranagar, Bangalore, Karnataka 560038"
            style={styles.textArea}
          />
        </View>

        {/* GST */}
        <View style={styles.inputGroup}>
          <Text style={styles.label}>GST Number</Text>

          <TextInput
            value="29ABCDE1234F1Z5"
            style={styles.input}
            placeholder="GST Number"
            placeholderTextColor="#A0A0A0"
          />
        </View>

        {/* Button */}
        <TouchableOpacity style={styles.saveBtn} onPress={handleSaveChanges}>
          <Text style={styles.saveBtnText}>Save Changes</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
  },

  header: {
    height: 58,
    backgroundColor: "#F2F2F2",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
  },

  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#EEE7FF",
    justifyContent: "center",
    alignItems: "center",
  },

  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },

  bannerContainer: {
    marginTop: 12,
    marginHorizontal: 10,
    position: "relative",
  },

  bannerImage: {
    width: "100%",
    height: 140,
    borderRadius: 10,
  },

  cameraBtn: {
    position: "absolute",
    right: 10,
    bottom: 10,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },

  profileWrapper: {
    position: "absolute",
    left: 14,
    bottom: -22,
  },

  profileImage: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 2,
    borderColor: "#fff",
  },

  smallCamera: {
    position: "absolute",
    bottom: 0,
    right: -2,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#4B5563",
    justifyContent: "center",
    alignItems: "center",
  },

  sectionTitle: {
    marginTop: 36,
    marginHorizontal: 12,
    marginBottom: 14,
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },

  inputGroup: {
    marginBottom: 16,
    paddingHorizontal: 12,
  },

  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#111827",
    marginBottom: 8,
  },

  input: {
    height: 48,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 12,
    fontSize: 13,
    color: "#111827",
  },

  phoneWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    backgroundColor: "#FAFAFA",
    paddingHorizontal: 12,
  },

  phoneInput: {
    flex: 1,
    height: 48,
    fontSize: 13,
    color: "#9CA3AF",
  },

  textArea: {
    minHeight: 88,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    backgroundColor: "#FAFAFA",
    padding: 12,
    fontSize: 13,
    color: "#374151",
    lineHeight: 20,
  },

  tagsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
  },

  tag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F3E8FF",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 18,
    marginRight: 8,
    marginBottom: 8,
  },

  tagText: {
    fontSize: 11,
    color: "#7E22CE",
    fontWeight: "600",
    marginRight: 4,
  },

  addServiceBtn: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },

  addServiceText: {
    marginLeft: 4,
    fontSize: 12,
    color: "#9CA3AF",
  },

  saveBtn: {
    height: 52,
    marginHorizontal: 12,
    marginTop: 10,
    borderRadius: 8,
    backgroundColor: "#9B3F1D",
    justifyContent: "center",
    alignItems: "center",
  },

  saveBtnText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "700",
  },
});

export default ProfileScreen;