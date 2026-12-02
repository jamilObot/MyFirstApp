import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { CLIENTS_DATA } from '../data/clientData';
import SearchBar from '@/shared/components/SearchBar';
import ClientList from '../components/ClientList';
import { styles } from '../styles/clientScreen.styles';

type FilterTab = 'All' | 'Recent' | 'Favourites';

export default function ClientsScreen(): React.JSX.Element {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<FilterTab>('All');

  // Filter by tab ('All', 'Recent', 'Favourites') AND search input
  const filteredClients = CLIENTS_DATA.filter((client) => {
    const matchesSearch =
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.category.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeFilter === 'Recent') return client.isRecent;
    if (activeFilter === 'Favourites') return client.isFavourite;
    return true; // 'All'
  });

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.subtitle}>YOUR ATELIER</Text>
          <Text style={styles.title}>Clients</Text>
        </View>

        <Link href="/clients/add" asChild>
          <TouchableOpacity style={styles.addCircleBtn} accessibilityRole="button">
            <Ionicons name="person-add-outline" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </Link>
      </View>

      {/* Reusable SearchBar */}
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Search clients"
      />

      {/* Filter Tabs: All / Recent / Favourites */}
      <View style={styles.tabRow}>
        {(['All', 'Recent', 'Favourites'] as FilterTab[]).map((tab) => {
          const isActive = activeFilter === tab;
          return (
            <TouchableOpacity
              key={tab}
              style={[styles.tabBtn, isActive && styles.activeTabBtn]}
              onPress={() => setActiveFilter(tab)}
            >
              <Text style={[styles.tabText, isActive && styles.activeTabText]}>
                {tab === 'All' ? `All ${CLIENTS_DATA.length}` : tab}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Reusable ClientList */}
      <ClientList clients={filteredClients} mode="directory" />
    </ScrollView>
  );
}

