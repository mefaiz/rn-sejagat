import { Ionicons } from "@expo/vector-icons";
import React, { useCallback, useMemo, useState } from "react";
import { ScrollView, StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AppBar } from "../components/AppBar";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { GridItem, GridView } from "../components/GridView";
import { SearchBar } from "../components/SearchBar";
import { ServiceCard } from "../components/ServiceCard";
import { ServicesSection } from "../components/ServicesSection";

const HomeContent: React.FC = () => {
  const [searchText, setSearchText] = useState<string>("");
  const [isSearchActive, setIsSearchActive] = useState<boolean>(false);

  const handleToggleSearch = useCallback(() => {
    setIsSearchActive((prev) => {
      if (prev) {
        setSearchText(""); // Clear search when closing
      }
      return !prev;
    });
  }, []);

  const handleCloseSearch = useCallback(() => {
    setIsSearchActive(false);
    setSearchText("");
  }, []);

  const handleMenuPress = useCallback(() => {
    // TODO: Implement menu navigation
    console.log("Menu pressed");
  }, []);

  const handleAvatarPress = useCallback(() => {
    // TODO: Implement avatar/profile navigation
    console.log("Avatar pressed");
  }, []);

  const handleViewMorePress = useCallback(() => {
    // TODO: Implement view more navigation
    console.log("View more pressed");
  }, []);

  const servicesData: GridItem[] = useMemo(
    () => [
      {
        id: "1",
        title: "Consultation",
        icon: "medical",
        accessibilityLabel: "Book a consultation",
        accessibilityHint: "Opens consultation booking screen",
        onPress: () => console.log("Consultation pressed"),
      },
      {
        id: "2",
        title: "Appointment",
        icon: "calendar",
        accessibilityLabel: "Book an appointment",
        accessibilityHint: "Opens appointment booking screen",
        onPress: () => console.log("Appointment pressed"),
      },
      {
        id: "3",
        title: "Reports",
        icon: "document-text",
        accessibilityLabel: "View reports",
        accessibilityHint: "Opens reports screen",
        onPress: () => console.log("Reports pressed"),
      },
      {
        id: "4",
        title: "History",
        icon: "time",
        accessibilityLabel: "View history",
        accessibilityHint: "Opens appointment history screen",
        onPress: () => console.log("History pressed"),
      },
    ],
    []
  );

  const handleServicePress = useCallback((item: GridItem) => {
    console.log("Service pressed:", item.title);
    // TODO: Navigate to service detail screen
  }, []);

  const renderServiceCard = useCallback(
    (item: GridItem) => (
      <ServiceCard item={item} onPress={() => handleServicePress(item)} />
    ),
    [handleServicePress]
  );

  const renderSearchBar = useCallback(() => {
    return (
      <SearchBar
        value={searchText}
        onChangeText={setSearchText}
        onClose={handleCloseSearch}
      />
    );
  }, [searchText, handleCloseSearch]);

  const renderRightIcons = useCallback(() => {
    return (
      <View style={styles.rightIcons}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={handleToggleSearch}
          accessibilityRole="button"
          accessibilityLabel="Open search"
          accessibilityHint="Opens the search bar to search for content"
        >
          <Ionicons name="search" size={24} color="#fff" />
        </TouchableOpacity>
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
    );
  }, [handleToggleSearch, handleAvatarPress]);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <AppBar
        onMenuPress={handleMenuPress}
        onAvatarPress={handleAvatarPress}
        renderSearchBar={isSearchActive ? renderSearchBar : undefined}
        renderRightIcons={!isSearchActive ? renderRightIcons : undefined}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        accessibilityRole="scrollbar"
      >
        <ServicesSection onViewMorePress={handleViewMorePress} />

        <GridView
          data={servicesData}
          columns={2}
          spacing={12}
          renderItem={renderServiceCard}
          onItemPress={handleServicePress}
          testID="services-grid"
        />
      </ScrollView>
    </SafeAreaView>
  );
};

const Home: React.FC = () => {
  return (
    <ErrorBoundary>
      <HomeContent />
    </ErrorBoundary>
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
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

