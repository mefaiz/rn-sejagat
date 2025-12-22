import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { COLORS, SPACING, TYPOGRAPHY } from "../constants";
import { HERO_IMAGE } from "../data/services";

const invoices = [
  { id: "#1C4AF8", status: "Paid", amount: "RM400.78", accent: "#24b25f" },
  { id: "#2B7F2A", status: "Pending", amount: "RM250.00", accent: "#6b2ae6" },
  { id: "#8D3F5E", status: "Overdue", amount: "RM150.50", accent: "#ff4d6d" },
];

const transactions = [
  { id: "#C174DB", amount: "RM400.78" },
  { id: "#C174DC", amount: "RM250.00" },
  { id: "#C174DD", amount: "RM600.45" },
];

const infoItems = [
  { icon: "call-outline", label: "Mobile Phone Number", value: "012-345-6789" },
  {
    icon: "mail-outline",
    label: "E-mail",
    value: "hidayah@wbselangor.org.my",
  },
  { icon: "navigate-outline", label: "Address", value: "1, Jalan Dua, Kampung Tiga" },
  { icon: "female-outline", label: "Gender", value: "Female" },
  { icon: "calendar-outline", label: "Age", value: "42 years old" },
  { icon: "card-outline", label: "I/C Number", value: "820212-01-1234" },
];

const Profile: React.FC = () => {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Top app header */}
        <View style={styles.header}>
          <TouchableOpacity style={styles.iconButton} accessibilityRole="button">
            <Ionicons name="menu" size={24} color={COLORS.primary} />
          </TouchableOpacity>

          <View style={styles.logo}>
            <View style={styles.logoMark}>
              <Ionicons name="heart" size={16} color={COLORS.primary} />
            </View>
          </View>

          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.iconButton} accessibilityRole="button">
              <Ionicons name="search" size={22} color={COLORS.primary} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton} accessibilityRole="button">
              <Ionicons
                name="notifications-outline"
                size={22}
                color={COLORS.primary}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.avatarButton} accessibilityRole="button">
              <View style={styles.headerAvatar}>
                <Ionicons name="person" size={16} color={COLORS.primary} />
              </View>
            </TouchableOpacity>
          </View>
        </View>

        {/* Profile hero card */}
        <View style={styles.profileCard}>
          <ImageBackground
            source={HERO_IMAGE}
            style={styles.heroImage}
            imageStyle={styles.heroImageContent}
          />
          <View style={styles.avatarWrap}>
            <Image
              source={HERO_IMAGE}
              style={styles.avatar}
              resizeMode="cover"
            />
          </View>
          <Text style={styles.name}>Nurul Hidayah Ibrahim</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color={COLORS.primary} />
            <Text style={styles.locationText}>Shah Alam, Selangor</Text>
          </View>
          <Text style={styles.about}>
            Massa ullamcorper tortor id sed nibh fringilla purus bibendum
            commodo consectetur elementum natoque velit commodo eu suspendisse
            diam arcu.
          </Text>
          <View style={styles.rolePill}>
            <View style={styles.roleDot} />
            <Text style={styles.roleText}>Admin</Text>
          </View>
          <TouchableOpacity style={styles.editButton} accessibilityRole="button">
            <Text style={styles.editButtonText}>Edit Profile</Text>
            <Ionicons name="arrow-forward" size={14} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Basic info list */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Information</Text>
          <View style={styles.sectionCard}>
            {infoItems.map((item) => (
              <View key={item.label} style={styles.infoRow}>
                <View style={styles.infoIcon}>
                  <Ionicons
                    name={item.icon as keyof typeof Ionicons.glyphMap}
                    size={16}
                    color={COLORS.primary}
                  />
                </View>
                <View style={styles.infoContent}>
                  <Text style={styles.infoLabel}>{item.label}</Text>
                  <Text style={styles.infoValue}>{item.value}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Invoices summary */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionIcon}>
              <Ionicons name="document-text-outline" size={18} color={COLORS.primary} />
            </View>
            <Text style={styles.sectionTitle}>Invoices</Text>
          </View>
          <View style={styles.listCard}>
            {invoices.map((invoice) => (
              <View key={invoice.id} style={styles.listRow}>
                <View>
                  <Text style={styles.listTitle}>Invoice {invoice.id}</Text>
                  <Text style={[styles.listStatus, { color: invoice.accent }]}>
                    {invoice.status}
                  </Text>
                </View>
                <Text style={styles.amountText}>{invoice.amount}</Text>
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.seeAllButton} accessibilityRole="button">
            <Text style={styles.seeAllText}>See all</Text>
            <Ionicons name="arrow-forward" size={14} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* Transactions summary */}
        <View style={styles.section}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionIcon}>
              <Ionicons name="swap-horizontal-outline" size={18} color={COLORS.primary} />
            </View>
            <Text style={styles.sectionTitle}>Transactions</Text>
          </View>
          <View style={styles.listCard}>
            {transactions.map((txn) => (
              <View key={txn.id} style={styles.listRow}>
                <View>
                  <Text style={styles.listTitle}>Receipt {txn.id}</Text>
                  <Text style={styles.listStatus}>Enquiry #D12BDB</Text>
                </View>
                <Text style={styles.amountText}>{txn.amount}</Text>
              </View>
            ))}
          </View>
          <TouchableOpacity style={styles.seeAllButton} accessibilityRole="button">
            <Text style={styles.seeAllText}>See all</Text>
            <Ionicons name="arrow-forward" size={14} color={COLORS.primary} />
          </TouchableOpacity>
        </View>

        {/* Medical record details */}
        <View style={[styles.section, styles.sectionBottom]}>
          <View style={styles.sectionHeaderRow}>
            <View style={styles.sectionIcon}>
              <Ionicons name="medkit-outline" size={18} color={COLORS.primary} />
            </View>
            <Text style={styles.sectionTitle}>Medical Record</Text>
          </View>
          <View style={styles.sectionCard}>
            <View style={styles.recordRow}>
              <Text style={styles.infoLabel}>Family History</Text>
              <Text style={styles.infoValue}>Heart Disease, Stroke</Text>
            </View>
            <View style={styles.recordRow}>
              <Text style={styles.infoLabel}>Diagnoses</Text>
              <Text style={styles.infoValue}>N/A</Text>
            </View>
            <View style={styles.recordRow}>
              <Text style={styles.infoLabel}>Disabilities</Text>
              <Text style={styles.infoValue}>Limited mobility in lower body</Text>
            </View>
            <View style={styles.recordRow}>
              <Text style={styles.infoLabel}>Consultation Remarks</Text>
              <Text style={styles.infoValue}>
                Suggested rehabilitation (physical therapy) and nursing care
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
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
    alignItems: "center",
    justifyContent: "center",
  },
  logoMark: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "#f2eaff",
    alignItems: "center",
    justifyContent: "center",
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  avatarButton: {
    marginLeft: 6,
  },
  headerAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.card,
  },
  profileCard: {
    marginTop: SPACING.lg,
    marginHorizontal: SPACING.lg,
    paddingBottom: SPACING.lg,
    backgroundColor: COLORS.card,
    borderRadius: 28,
    alignItems: "center",
    shadowColor: "#3a236f",
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  heroImage: {
    width: "100%",
    height: 150,
  },
  heroImageContent: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
  },
  avatarWrap: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: COLORS.card,
    alignItems: "center",
    justifyContent: "center",
    marginTop: -44,
    borderWidth: 2,
    borderColor: COLORS.card,
  },
  avatar: {
    width: 78,
    height: 78,
    borderRadius: 39,
  },
  name: {
    marginTop: SPACING.sm,
    fontSize: 18,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primaryDark,
  },
  locationRow: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  locationText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.muted,
  },
  about: {
    marginTop: SPACING.md,
    paddingHorizontal: SPACING.lg,
    textAlign: "center",
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.muted,
    lineHeight: 18,
  },
  rolePill: {
    marginTop: SPACING.md,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#efe6ff",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  roleDot: {
    width: 6,
    height: 6,
    borderRadius: 999,
    backgroundColor: "#24b25f",
  },
  roleText: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.primaryDark,
  },
  editButton: {
    marginTop: SPACING.lg,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: COLORS.accent,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 16,
  },
  editButtonText: {
    color: "#fff",
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.bold,
  },
  section: {
    marginTop: SPACING.xl,
    paddingHorizontal: SPACING.lg,
  },
  sectionBottom: {
    paddingBottom: SPACING.xxl,
  },
  sectionTitle: {
    fontSize: TYPOGRAPHY.size.lg,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primaryDark,
  },
  sectionCard: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
  },
  infoRow: {
    flexDirection: "row",
    gap: SPACING.md,
    alignItems: "center",
  },
  infoIcon: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: "#f2eaff",
    alignItems: "center",
    justifyContent: "center",
  },
  infoContent: {
    flex: 1,
    gap: 2,
  },
  infoLabel: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.muted,
  },
  infoValue: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.primaryDark,
  },
  sectionHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SPACING.sm,
  },
  sectionIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#f2eaff",
    alignItems: "center",
    justifyContent: "center",
  },
  listCard: {
    marginTop: SPACING.md,
    backgroundColor: COLORS.card,
    borderRadius: 20,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    gap: SPACING.md,
  },
  listRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  listTitle: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.primaryDark,
  },
  listStatus: {
    marginTop: 4,
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.muted,
  },
  amountText: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.primaryDark,
  },
  seeAllButton: {
    marginTop: SPACING.md,
    alignSelf: "flex-end",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#f2eaff",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 14,
  },
  seeAllText: {
    fontSize: TYPOGRAPHY.size.sm,
    fontWeight: TYPOGRAPHY.weight.semibold,
    color: COLORS.primary,
  },
  recordRow: {
    gap: 4,
  },
});
