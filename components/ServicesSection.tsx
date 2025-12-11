import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface ServicesSectionProps {
  onViewMorePress?: () => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onViewMorePress,
}) => {
  return (
    <View style={styles.servicesContainer}>
      <View>
        <Text style={styles.servicesText}>Services</Text>
      </View>
      <TouchableOpacity
        onPress={onViewMorePress}
        accessibilityRole="button"
        accessibilityLabel="View more services"
        accessibilityHint="Shows more available services"
      >
        <View style={styles.viewMoreContainer}>
          <Text style={styles.viewMoreText}>View More</Text>
          <Ionicons name="arrow-forward" size={24} color="#111111" />
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  servicesContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  servicesText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111111",
  },
  viewMoreContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  viewMoreText: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#111111",
  },
});

