// components/BottomNavigator.jsx
import { Ionicons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import {
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const PRIMARY = "#89361c";

const BottomNavigator = () => {
  const router = useRouter();
  const pathname = usePathname();

  const tabs = [
    {
      name: "Home",
      icon: "home-outline",
      activeIcon: "home",
      route: "/home",
    },
    {
      name: "Enquiries",
      icon: "document-text-outline",
      activeIcon: "document-text",
      route: "/enquiries",
    },
    {
      name: "Favorites",
      icon: "heart-outline",
      activeIcon: "heart",
      route: "/favorites",
    },
    {
      name: "Profile",
      icon: "person-outline",
      activeIcon: "person",
      route: "/profile",
    },
  ];

  return (
    <View style={styles.wrapper}>
      <View style={styles.container}>
        {tabs.map((tab) => {
          const active = pathname === tab.route;

          return (
            <TouchableOpacity
              key={tab.route}
              style={styles.tab}
              activeOpacity={0.8}
              onPress={() => router.push(tab.route)} // Use push instead of replace
            >
              <Ionicons
                name={active ? tab.activeIcon : tab.icon}
                size={22}
                color={active ? PRIMARY : "#9CA3AF"}
              />

              <Text style={[styles.label, active && styles.activeLabel]}>
                {tab.name}
              </Text>

              {active && <View style={styles.activeDot} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderColor: "#f1f1f1",
    paddingBottom: Platform.OS === "ios" ? 22 : 10,
  },

  container: {
    height: 70,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    backgroundColor: "#fff",
  },

  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },

  label: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 5,
    fontWeight: "500",
  },

  activeLabel: {
    color: PRIMARY,
    fontWeight: "700",
  },

  activeDot: {
    width: 5,
    height: 5,
    borderRadius: 20,
    backgroundColor: PRIMARY,
    marginTop: 4,
  },
});

export default BottomNavigator;