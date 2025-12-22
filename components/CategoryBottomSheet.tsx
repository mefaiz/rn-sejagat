import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Modal, Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { COLORS, SPACING, TYPOGRAPHY } from "../constants";
import { CategoryItem } from "../data/categories";

interface CategoryBottomSheetProps {
  visible: boolean;
  categories: CategoryItem[];
  onSelect: (category: CategoryItem) => void;
  onClose: () => void;
}

export const CategoryBottomSheet: React.FC<CategoryBottomSheetProps> = ({
  visible,
  categories,
  onSelect,
  onClose,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.card}>
          <Text style={styles.title}>Categories Menu</Text>
          <View style={styles.list}>
            {categories.map((category) => (
              <TouchableOpacity
                key={category.id}
                style={styles.item}
                onPress={() => onSelect(category)}
                accessibilityRole="button"
                accessibilityLabel={category.label}
              >
                <View style={styles.icon}>
                  <Ionicons
                    name={category.icon as keyof typeof Ionicons.glyphMap}
                    size={20}
                    color={COLORS.primary}
                  />
                </View>
                <Text style={styles.itemText}>{category.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "flex-end",
  },
  card: {
    backgroundColor: COLORS.card,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: SPACING.xl,
    paddingTop: SPACING.lg,
    paddingBottom: 28,
  },
  title: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.muted,
    marginBottom: SPACING.lg,
  },
  list: {
    gap: SPACING.lg,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.md,
  },
  icon: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#f2eaff",
    alignItems: "center",
    justifyContent: "center",
  },
  itemText: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primaryDark,
  },
});
