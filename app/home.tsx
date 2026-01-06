import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { CategoryBottomSheet } from "../components/CategoryBottomSheet";
import { ErrorBoundary } from "../components/ErrorBoundary";
import { ServiceListCard } from "../components/ServiceListCard";
import { COLORS, SPACING, TYPOGRAPHY } from "../constants";
import { CATEGORIES, CategoryItem } from "../data/categories";
import { HERO_IMAGE, SERVICES, ServiceItem } from "../data/services";
import { fetchCategories } from "../src/services/categoryService";
import { fetchServices } from "../src/services/serviceService";

const HomeContent: React.FC = () => {
  const [services, setServices] = useState<ServiceItem[]>(SERVICES);
  const [isServicesLoading, setIsServicesLoading] = useState(false);
  const [servicesError, setServicesError] = useState<string | null>(null);
  const hasLoadedServices = useRef(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [categories, setCategories] = useState<CategoryItem[]>(CATEGORIES);
  const [isCategoryLoading, setIsCategoryLoading] = useState(false);
  const [categoryError, setCategoryError] = useState<string | null>(null);
  const hasLoadedCategories = useRef(false);

  const loadServices = useCallback(async () => {
    setIsServicesLoading(true);
    setServicesError(null);
    try {
      const data = await fetchServices();
      setServices(data);
      hasLoadedServices.current = true;
    } catch {
      setServicesError("Unable to load services. Please try again.");
    } finally {
      setIsServicesLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!hasLoadedServices.current && !isServicesLoading) {
      loadServices();
    }
  }, [isServicesLoading, loadServices]);

  const loadCategories = useCallback(async () => {
    setIsCategoryLoading(true);
    setCategoryError(null);
    try {
      const data = await fetchCategories();
      setCategories(data);
      hasLoadedCategories.current = true;
    } catch {
      setCategoryError("Unable to load categories. Please try again.");
    } finally {
      setIsCategoryLoading(false);
    }
  }, []);

  const handleCategorySelect = (category: CategoryItem) => {
    setSelectedCategory(category.title);
    setIsCategoryOpen(false);
  };

  const handleCategoryOpen = () => {
    setIsCategoryOpen(true);
    if (!hasLoadedCategories.current && !isCategoryLoading) {
      loadCategories();
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.iconButton}
            accessibilityRole="button"
            accessibilityLabel="Open menu"
          >
            <Ionicons name="menu" size={24} color={COLORS.primary} />
          </TouchableOpacity>

          <View style={styles.logo}>
            <View style={styles.logoMark}>
              <Ionicons name="heart" size={16} color={COLORS.primary} />
            </View>
            <Text style={styles.logoText}>Everbloom</Text>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity
              style={styles.iconButton}
              accessibilityRole="button"
              accessibilityLabel="Search"
            >
              <Ionicons name="search" size={22} color={COLORS.primary} />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.iconButton}
              accessibilityRole="button"
              accessibilityLabel="Notifications"
            >
              <Ionicons
                name="notifications-outline"
                size={22}
                color={COLORS.primary}
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.avatarButton}
              accessibilityRole="button"
              accessibilityLabel="Profile"
              onPress={() => router.push("/profile")}
            >
              <View style={styles.avatar}>
                <Ionicons name="person" size={16} color={COLORS.primary} />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Category filter */}
        <TouchableOpacity
          style={styles.categoryPill}
          accessibilityRole="button"
          accessibilityLabel="All categories"
          onPress={handleCategoryOpen}
        >
          <Text style={styles.categoryText}>{selectedCategory}</Text>
          <Ionicons name="chevron-down" size={16} color={COLORS.primary} />
        </TouchableOpacity>

        {/* Hero banner */}
        <ImageBackground
          source={HERO_IMAGE}
          style={styles.heroCard}
          imageStyle={styles.heroImage}
        >
          <View style={styles.heroOverlay}>
            <View style={styles.heroBadge}>
              <Ionicons name="leaf" size={14} color={COLORS.primary} />
              <Text style={styles.heroBadgeText}>Everbloom</Text>
            </View>
            <Text style={styles.heroTitle}>
              Personalized Care for Your Loved Ones
            </Text>
          </View>
        </ImageBackground>

        {/* Carousel dots */}
        <View style={styles.dotsRow}>
          <View style={styles.dot} />
          <View style={styles.dotMuted} />
          <View style={styles.dotMuted} />
        </View>

        {/* Services header */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Services</Text>
          <TouchableOpacity
            style={styles.viewMore}
            accessibilityRole="button"
            accessibilityLabel="View more services"
          >
            <Text style={styles.viewMoreText}>View More</Text>
            <View style={styles.viewMoreIcon}>
              <Ionicons name="arrow-forward" size={14} color={COLORS.primary} />
            </View>
          </TouchableOpacity>
        </View>

        {/* Services list */}
        <View style={styles.cardsList}>
          {isServicesLoading ? (
            <View style={styles.stateContainer}>
              <ActivityIndicator size="small" color={COLORS.primary} />
              <Text style={styles.stateText}>Loading services...</Text>
            </View>
          ) : servicesError ? (
            <View style={styles.stateContainer}>
              <Text style={styles.stateText}>{servicesError}</Text>
              <TouchableOpacity
                style={styles.retryButton}
                onPress={loadServices}
                accessibilityRole="button"
                accessibilityLabel="Retry loading services"
              >
                <Text style={styles.retryText}>Retry</Text>
              </TouchableOpacity>
            </View>
          ) : services.length === 0 ? (
            <Text style={styles.stateText}>No services available.</Text>
          ) : (
            services.map((service) => (
              <ServiceListCard key={service.id} item={service} />
            ))
          )}
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <View style={styles.footerLogo}>
            <Ionicons name="flower" size={20} color={COLORS.primary} />
          </View>
          <View style={styles.footerSocial}>
            <Ionicons name="logo-facebook" size={18} color={COLORS.primary} />
            <Ionicons name="logo-instagram" size={18} color={COLORS.primary} />
            <Ionicons name="logo-twitter" size={18} color={COLORS.primary} />
            <Ionicons name="logo-linkedin" size={18} color={COLORS.primary} />
          </View>
        </View>

        {/* Categories bottom sheet */}
        <CategoryBottomSheet
          visible={isCategoryOpen}
          categories={categories}
          onSelect={handleCategorySelect}
          onClose={() => setIsCategoryOpen(false)}
          isLoading={isCategoryLoading}
          errorMessage={categoryError}
          onRetry={loadCategories}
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
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    paddingBottom: SPACING.xxl,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: SPACING.lg,
    paddingTop: 10,
  },
  iconButton: {
    padding: 6,
  },
  logo: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  logoMark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#f2eaff",
    alignItems: "center",
    justifyContent: "center",
  },
  logoText: {
    fontSize: 16,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primaryDark,
    letterSpacing: 0.3,
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  avatarButton: {
    marginLeft: 6,
  },
  avatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  categoryPill: {
    alignSelf: "flex-start",
    marginTop: SPACING.lg,
    marginLeft: SPACING.lg,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 18,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  categoryText: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.text,
  },
  heroCard: {
    marginTop: SPACING.lg,
    marginHorizontal: SPACING.lg,
    borderRadius: 24,
    overflow: "hidden",
    minHeight: 180,
    justifyContent: "flex-end",
  },
  heroImage: {
    borderRadius: 24,
  },
  heroOverlay: {
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    margin: SPACING.lg,
    padding: 14,
    borderRadius: 18,
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: SPACING.sm,
  },
  heroBadgeText: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  heroTitle: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primaryDark,
    lineHeight: 22,
  },
  dotsRow: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
    marginTop: SPACING.md,
  },
  dot: {
    width: 18,
    height: 6,
    borderRadius: 999,
    backgroundColor: COLORS.primary,
  },
  dotMuted: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: "#d7c7ff",
  },
  sectionHeader: {
    marginTop: 22,
    paddingHorizontal: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.size.xl,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primaryDark,
  },
  viewMore: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  viewMoreText: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.primary,
  },
  viewMoreIcon: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#f2eaff",
    alignItems: "center",
    justifyContent: "center",
  },
  cardsList: {
    paddingHorizontal: SPACING.lg,
    marginTop: SPACING.md,
    gap: SPACING.lg,
  },
  stateContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SPACING.md,
    gap: SPACING.sm,
  },
  stateText: {
    fontSize: TYPOGRAPHY.size.md,
    color: COLORS.muted,
    textAlign: "center",
  },
  retryButton: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.sm,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  retryText: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.primary,
  },
  footer: {
    marginTop: SPACING.xxl,
    alignItems: "center",
    gap: SPACING.md,
  },
  footerLogo: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#f2eaff",
    alignItems: "center",
    justifyContent: "center",
  },
  footerSocial: {
    flexDirection: "row",
    gap: SPACING.md,
  },
  footerText: {
    fontSize: TYPOGRAPHY.size.xs,
    color: COLORS.muted,
  },
});
