import { Ionicons } from "@expo/vector-icons";
import React, { useCallback } from "react";
import { Platform, StyleSheet, TouchableOpacity, View } from "react-native";

interface AppBarProps {
  onMenuPress?: () => void;
  onAvatarPress?: () => void;
  renderSearchBar?: () => React.ReactNode;
  renderRightIcons?: () => React.ReactNode;
}

export const AppBar: React.FC<AppBarProps> = ({
  onMenuPress,
  onAvatarPress,
  renderSearchBar,
  renderRightIcons,
}) => {
  const handleMenuPress = useCallback(() => {
    onMenuPress?.();
  }, [onMenuPress]);

  const handleAvatarPress = useCallback(() => {
    onAvatarPress?.();
  }, [onAvatarPress]);

  return (
    <View style={styles.appBar}>
      <TouchableOpacity
        style={styles.iconButton}
        onPress={handleMenuPress}
        accessibilityRole="button"
        accessibilityLabel="Open menu"
        accessibilityHint="Opens the navigation menu"
      >
        <Ionicons name="menu" size={24} color="#fff" />
      </TouchableOpacity>

      {renderSearchBar ? (
        renderSearchBar()
      ) : renderRightIcons ? (
        renderRightIcons()
      ) : (
        <View style={styles.rightIcons}>
          <TouchableOpacity
            style={styles.avatarButton}
            onPress={handleAvatarPress}
            accessibilityRole="button"
            accessibilityLabel="User profile"
            accessibilityHint="Opens your profile"
          >
            <View style={styles.avatar}>
              <Ionicons name="person" size={15} color="#111111" />
            </View>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  appBar: {
    backgroundColor: "#6200ee",
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  iconButton: {
    padding: 4,
  },
  rightIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  avatarButton: {
    marginLeft: 4,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
});

