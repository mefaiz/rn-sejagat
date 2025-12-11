import { Ionicons } from "@expo/vector-icons";
import React, { useCallback } from "react";
import { Platform, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { GridItem } from "./GridView";

interface ServiceCardProps {
  item: GridItem;
  onPress?: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ item, onPress }) => {
  const handlePress = useCallback(() => {
    item.onPress?.();
    onPress?.();
  }, [item, onPress]);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={handlePress}
      activeOpacity={0.7}
      accessibilityRole="button"
      accessibilityLabel={item.accessibilityLabel || item.title}
      accessibilityHint={item.accessibilityHint || `Opens ${item.title} service`}
    >
      {item.icon && (
        <View style={styles.iconContainer}>
          <Ionicons name={item.icon as any} size={32} color="#6200ee" />
        </View>
      )}
      <Text style={styles.title} numberOfLines={2}>
        {item.title}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    justifyContent: "center",
    alignItems: "center",
    minHeight: 120,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  iconContainer: {
    marginBottom: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111111",
    textAlign: "center",
  },
});

