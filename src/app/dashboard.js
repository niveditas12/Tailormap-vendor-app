import { Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import {
    Image,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import BottomNavigator from "../components/BottomNavigator";

const Dashboard = () => {
  const router = useRouter();

  const handleViewLeads = () => {
    router.push("/enquiries");
  };

  const handleUpdateProfile = () => {
    router.push("/editprofilescreen");
  };

  const handleSeeAll = () => {
    router.push("/enquiries");
  };

  const handleNotification = () => {
    // Handle notification
    console.log("Notification pressed");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.profileSection}>
            <Image
              source={{
                uri: "https://i.pravatar.cc/150?img=12",
              }}
              style={styles.profileImage}
            />

            <View>
              <View style={styles.nameRow}>
                <Text style={styles.name}>Elite Stitches</Text>

                <Ionicons
                  name="checkmark-circle"
                  size={14}
                  color="#D4A017"
                  style={{ marginLeft: 4 }}
                />
              </View>

              <Text style={styles.activeText}>Active Profile</Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.notificationBtn}
            onPress={handleNotification}
          >
            <Ionicons name="notifications-outline" size={20} color="#6B21A8" />
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View style={styles.divider} />

        {/* Overview */}
        <Text style={styles.sectionTitle}>Overview</Text>

        <View style={styles.cardRow}>
          {/* Card 1 */}
          <View style={styles.card}>
            <View style={[styles.iconBox, { backgroundColor: "#8B3A1B" }]}>
              <Feather name="message-square" size={18} color="#fff" />
            </View>

            <Text style={styles.cardValue}>148</Text>
            <Text style={styles.cardLabel}>Total Enquiries</Text>
          </View>

          {/* Card 2 */}
          <View style={styles.card}>
            <View style={[styles.iconBox, { backgroundColor: "#16A34A" }]}>
              <Ionicons name="people-outline" size={18} color="#fff" />
            </View>

            <Text style={styles.cardValue}>12</Text>
            <Text style={styles.cardLabel}>New Leads</Text>
          </View>

          {/* Card 3 */}
          <View style={styles.card}>
            <View style={[styles.iconBox, { backgroundColor: "#F4A300" }]}>
              <Ionicons name="eye-outline" size={18} color="#fff" />
            </View>

            <Text style={styles.cardValue}>890</Text>
            <Text style={styles.cardLabel}>Profile Views</Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.buttonRow}>
          <TouchableOpacity 
            style={styles.primaryButton}
            onPress={handleViewLeads}
          >
            <Feather name="list" size={16} color="#fff" />

            <Text style={styles.primaryButtonText}>View Leads</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.secondaryButton}
            onPress={handleUpdateProfile}
          >
            <Feather name="user" size={16} color="#6B21A8" />

            <Text style={styles.secondaryButtonText}>Update Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Enquiries */}
        <View style={styles.recentHeader}>
          <Text style={styles.sectionTitle}>Recent Enquiries</Text>

          <TouchableOpacity onPress={handleSeeAll}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        {/* Card 1 */}
        <View style={styles.enquiryCard}>
          <View style={styles.enquiryTop}>
            <View>
              <Text style={styles.enquiryTitle}>
                Bridal Lehenga Stitching
              </Text>

              <Text style={styles.enquirySub}>
                Neha Sharma • +91 98765 43210
              </Text>
            </View>

            <View style={styles.newLeadBadge}>
              <Text style={styles.newLeadText}>NEW LEAD</Text>
            </View>
          </View>

          <View style={styles.dashedLine} />

          <View style={styles.enquiryBottom}>
            <View style={styles.bottomItem}>
              <Ionicons
                name="calendar-outline"
                size={14}
                color="#9CA3AF"
              />
              <Text style={styles.bottomText}>Oct 24, 2023</Text>
            </View>

            <View style={styles.bottomItem}>
              <MaterialIcons name="currency-rupee" size={14} color="#9CA3AF" />
              <Text style={styles.bottomText}>15,000 - 20,000</Text>
            </View>
          </View>
        </View>

        {/* Card 2 */}
        <View style={styles.enquiryCard}>
          <View style={styles.enquiryTop}>
            <View>
              <Text style={styles.enquiryTitle}>Custom Men's Suit</Text>

              <Text style={styles.enquirySub}>
                Rahul Verma • +91 91234 56789
              </Text>
            </View>

            <View style={styles.respondedBadge}>
              <Text style={styles.respondedText}>RESPONDED</Text>
            </View>
          </View>

          <View style={styles.dashedLine} />

          <View style={styles.enquiryBottom}>
            <View style={styles.bottomItem}>
              <Ionicons
                name="calendar-outline"
                size={14}
                color="#9CA3AF"
              />
              <Text style={styles.bottomText}>Oct 23, 2023</Text>
            </View>

            <View style={styles.bottomItem}>
              <MaterialIcons name="currency-rupee" size={14} color="#9CA3AF" />
              <Text style={styles.bottomText}>8,000 - 10,000</Text>
            </View>
          </View>
        </View>
        
        {/* Add bottom padding to prevent content hiding behind bottom navigator */}
        <View style={styles.bottomPadding} />
      </ScrollView>
      
      {/* Bottom Navigator */}
      <BottomNavigator />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingTop: 10,
  },

  profileSection: {
    flexDirection: "row",
    alignItems: "center",
  },

  profileImage: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 10,
  },

  nameRow: {
    flexDirection: "row",
    alignItems: "center",
  },

  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },

  activeText: {
    marginTop: 2,
    fontSize: 12,
    color: "#16A34A",
    fontWeight: "500",
  },

  notificationBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#F3E8FF",
    justifyContent: "center",
    alignItems: "center",
  },

  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 16,
    marginHorizontal: 14,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 14,
    paddingHorizontal: 14,
  },

  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 14,
  },

  card: {
    width: "31%",
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ECECEC",
    padding: 12,
  },

  iconBox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  cardValue: {
    fontSize: 28,
    fontWeight: "700",
    color: "#111827",
  },

  cardLabel: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 4,
  },

  buttonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
    marginBottom: 24,
    paddingHorizontal: 14,
  },

  primaryButton: {
    width: "48%",
    height: 48,
    borderRadius: 8,
    backgroundColor: "#9B3F1D",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  primaryButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 8,
  },

  secondaryButton: {
    width: "48%",
    height: 48,
    borderRadius: 8,
    backgroundColor: "#F3E8FF",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  secondaryButtonText: {
    color: "#6B21A8",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 8,
  },

  recentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
    paddingHorizontal: 14,
  },

  seeAll: {
    fontSize: 12,
    color: "#9B3F1D",
    fontWeight: "600",
  },

  enquiryCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#ECECEC",
    padding: 14,
    marginBottom: 12,
    marginHorizontal: 14,
  },

  enquiryTop: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  enquiryTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#111827",
  },

  enquirySub: {
    marginTop: 4,
    fontSize: 12,
    color: "#9CA3AF",
  },

  newLeadBadge: {
    backgroundColor: "#F6D44B",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    height: 24,
  },

  newLeadText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#5C4200",
  },

  respondedBadge: {
    backgroundColor: "#F3E8FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    height: 24,
  },

  respondedText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#7E22CE",
  },

  dashedLine: {
    borderStyle: "dashed",
    borderWidth: 0.8,
    borderColor: "#E5E7EB",
    marginVertical: 14,
  },

  enquiryBottom: {
    flexDirection: "row",
    alignItems: "center",
  },

  bottomItem: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 20,
  },

  bottomText: {
    marginLeft: 4,
    fontSize: 12,
    color: "#9CA3AF",
  },

  bottomPadding: {
    height: 80, // Add padding to prevent content from hiding behind bottom navigator
  },
});

export default Dashboard;