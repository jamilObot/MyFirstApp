import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Client } from '../data/clientData';
import { styles } from '../styles/clientList.styles';

interface ClientListProps {
  clients: Client[];
  mode: 'fitting' | 'directory';
  onClientPress?: (client: Client) => void;
}

export default function ClientList({
  clients,
  mode,
  onClientPress,
}: ClientListProps): React.JSX.Element {
  if (clients.length === 0) {
    return (
      <View style={styles.emptyBox}>
        <Text style={styles.emptyText}>No clients found.</Text>
      </View>
    );
  }

  return (
    <View style={styles.listContainer}>
      {clients.map((client) => (
        <TouchableOpacity
          key={client.id}
          style={styles.card}
          activeOpacity={0.75}
          onPress={() => onClientPress && onClientPress(client)}
        >
          {/* Circle Avatar */}
          <View style={[styles.avatar, { backgroundColor: client.avatarBg }]}>
            <Text style={styles.avatarText}>{client.initials}</Text>
          </View>

          {/* Middle Info */}
          <View style={styles.infoBox}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>{client.name}</Text>
              {mode === 'directory' && client.isFavourite && (
                <Ionicons
                  name="star"
                  size={14}
                  color="#D98A54"
                  style={styles.starIcon}
                />
              )}
            </View>

            <Text style={styles.subText}>
              {mode === 'fitting'
                ? client.fittingTask
                : `${client.category} · ${client.measurementsCount} measurements`}
            </Text>
          </View>

          {/* Right Side Status / Date */}
          <View style={styles.rightBox}>
            {mode === 'fitting' ? (
              <Text style={styles.fittingDay}>{client.fittingDay}</Text>
            ) : (
              <>
                <Text style={styles.updatedLabel}>UPDATED</Text>
                <Text style={styles.updatedDate}>{client.lastUpdated}</Text>
              </>
            )}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

