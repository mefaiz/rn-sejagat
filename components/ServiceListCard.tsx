import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../constants";
import { ServiceItem } from "../data/services";

interface ServiceListCardProps {
  item: ServiceItem;
}

export const ServiceListCard: React.FC<ServiceListCardProps> = ({ item }) => {
  return (
    <View style={styles.card}>
      {/* Card image */}
      <Image source={item.image} style={styles.image} />
      {/* Card content */}
      <View style={styles.body}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.price}>{item.price}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderRadius: 22,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  image: {
    width: "100%",
    height: 160,
  },
  body: {
    padding: 14,
  },
  title: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primaryDark,
  },
  description: {
    marginTop: 6,
    fontSize: TYPOGRAPHY.size.sm,
    lineHeight: 16,
    color: COLORS.muted,
  },
  price: {
    marginTop: SPACING.sm,
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.accent,
  },
});
