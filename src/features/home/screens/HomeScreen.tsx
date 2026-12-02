import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Link, useLocalSearchParams } from "expo-router";
import { CLIENTS_DATA } from "@/features/clients/data/clientData";
import SearchBar from "@/shared/components/SearchBar";
import OrderSummaryCard from "../components/OrderSummaryCard";
import ClientList from "@/features/clients/components/ClientList";

import BottomNavbar, { TabName } from "@/shared/components/BottomNavbar";
import ClientsScreen from "@/features/clients/screens/ClientScreen";
import { styles } from "../styles/homeScreen.styles";
import StaticBar from "../../../shared/components/StaticBar";
// Import your other screens here, e.g.:
// import ProfileScreen from './ProfileScreen';

export default function HomeScreen(): React.JSX.Element {
  const { tab } = useLocalSearchParams<{ tab?: TabName }>();
  const [currentTab, setCurrentTab] = useState<TabName>(
    tab === "Profile" ? "Profile" : "Home",
  );
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Filter upcoming fittings from CLIENTS_DATA and limit to 3
  const upcomingFittings = CLIENTS_DATA.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (client.fittingTask &&
        client.fittingTask.toLowerCase().includes(searchQuery.toLowerCase()));

    return client.hasUpcomingFitting && matchesSearch;
  }).slice(0, 3);

  // Dashboard content shown when 'Home' tab is active
  const renderHomeDashboard = (): React.JSX.Element => (
    <View style={styles.container}>
      <View style={styles.fixedHeader}>
        <StaticBar
          title="Good morning,"
          contentText="Nana’s Atelier"
          profileContent="NA"
          showOnlineDot
        />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Reusable SearchBar */}
        <SearchBar
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search clients or orders"
        />

        {/* Reusable Order Summary Card */}
        <OrderSummaryCard
          totalOrders={24}
          growthText="+12%"
          inProgress={8}
          completed={11}
          upcoming={5}
        />

        {/* Quick Action Cards */}
        <View style={styles.actionRow}>
          <Link href="/measurement/new" asChild>
            <TouchableOpacity style={styles.actionCard} activeOpacity={0.8}>
              <View style={[styles.iconBox, { backgroundColor: "#F3E7DF" }]}>
                <Ionicons name="pencil-outline" size={20} color="#8E5B49" />
              </View>
              <Text style={styles.actionTitle}>New{"\n"}measurement</Text>
              <Text style={styles.actionSub}>Record a client fitting</Text>
            </TouchableOpacity>
          </Link>

          <Link href="/clients/add" asChild>
            <TouchableOpacity style={styles.actionCard} activeOpacity={0.8}>
              <View style={[styles.iconBox, { backgroundColor: "#E4EAE2" }]}>
                <Ionicons name="person-add-outline" size={20} color="#546B53" />
              </View>
              <Text style={styles.actionTitle}>Add client</Text>
              <Text style={styles.actionSub}>Create a client profile</Text>
            </TouchableOpacity>
          </Link>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Measurements</Text>
          <Link href="/measurement">
            <Text style={styles.viewAllText}>View records</Text>
          </Link>
        </View>

        {/* Upcoming Fittings Section */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming fittings</Text>
          <TouchableOpacity onPress={() => setCurrentTab("Clients")}>
            <Text style={styles.viewAllText}>View all</Text>
          </TouchableOpacity>
        </View>

        {/* Reusable ClientList (max 3 upcoming fittings) */}
        <ClientList clients={upcomingFittings} mode="fitting" />
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Active Screen Area */}
      <View style={styles.screenWrapper}>
        {currentTab === "Home" && renderHomeDashboard()}
        {currentTab === "Clients" && <ClientsScreen />}
        {currentTab === "Profile" && (
          // Replace with <ProfileScreen /> when ready
          <View style={styles.placeholderScreen}>
            <Text style={styles.placeholderText}>Profile Screen</Text>
          </View>
        )}
      </View>

      {/* Persistent Reusable Bottom Navbar */}
      <BottomNavbar
        activeTab={currentTab}
        onSelectTab={(tab) => setCurrentTab(tab)}
        onNewPress={() => console.log("Open New Modal / Screen")}
      />
    </SafeAreaView>
  );
}
