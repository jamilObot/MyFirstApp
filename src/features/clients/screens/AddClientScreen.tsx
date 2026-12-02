import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, router } from 'expo-router';
import { addClientRecord } from '../data/clientData';
import {
  NEW_CLIENT_INITIAL_VALUES,
  NewClientFormValues,
} from '../data/data';
import { styles } from '../styles/addClient.styles';

export default function AddClientScreen(): React.JSX.Element {
  const [values, setValues] = useState<NewClientFormValues>({
    ...NEW_CLIENT_INITIAL_VALUES,
  });
  const [continueToOrder, setContinueToOrder] = useState(true);
  const [sendReminders, setSendReminders] = useState(true);

  const updateValue = (field: keyof NewClientFormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const saveClient = () => {
    if (!values.fullName.trim()) {
      Alert.alert('Name required', 'Enter the client’s full name to continue.');
      return;
    }

    const client = addClientRecord({ ...values, sendReminders });
    Alert.alert(
      'Client added',
      `${client.name} has been added to your client list.`,
      [
        {
          text: continueToOrder ? 'Continue' : 'Done',
          onPress: () =>
            router.replace(
              continueToOrder
                ? {
                    pathname: '/measurement/new',
                    params: { clientId: client.id },
                  }
                : '/clients',
            ),
        },
      ],
    );
  };

  return (
    <View style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Link href="/homeScreenRoute" asChild>
            <TouchableOpacity style={styles.backButton} accessibilityRole="button">
              <Ionicons name="chevron-back" size={18} color="#493B3A" />
            </TouchableOpacity>
          </Link>
          <View style={styles.headerTitle}>
            <Text style={styles.eyebrow}>CLIENT PROFILE</Text>
            <Text style={styles.title}>Add client</Text>
          </View>
          <TouchableOpacity onPress={saveClient} accessibilityRole="button">
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.photoArea}>
          <TouchableOpacity
            style={styles.photoButton}
            accessibilityRole="button"
            accessibilityLabel="Add a client photo"
          >
            <Ionicons name="camera-outline" size={23} color="#7d2837" />
            <View style={styles.photoPlus}>
              <Ionicons name="add" size={17} color="#fffdf9" />
            </View>
          </TouchableOpacity>
          <Text style={styles.photoCaption}>Add a photo</Text>
        </View>

        <Text style={styles.sectionLabel}>PERSONAL DETAILS</Text>

        <View style={styles.nameField}>
          <Text style={styles.fieldLabel}>Full name</Text>
          <TextInput
            style={styles.input}
            value={values.fullName}
            onChangeText={(text) => updateValue('fullName', text)}
            placeholder="Full name"
            placeholderTextColor="#a99b96"
            accessibilityLabel="Full name"
          />
        </View>

        <View style={styles.contactRow}>
          <View style={styles.contactField}>
            <Text style={styles.fieldLabel}>Phone</Text>
            <TextInput
              style={styles.input}
              value={values.phone}
              onChangeText={(text) => updateValue('phone', text)}
              placeholder="Phone"
              placeholderTextColor="#a99b96"
              keyboardType="phone-pad"
              accessibilityLabel="Phone"
            />
          </View>
          <View style={styles.contactField}>
            <Text style={styles.fieldLabel}>Email</Text>
            <TextInput
              style={styles.input}
              value={values.email}
              onChangeText={(text) => updateValue('email', text)}
              placeholder="Email"
              placeholderTextColor="#a99b96"
              keyboardType="email-address"
              autoCapitalize="none"
              accessibilityLabel="Email"
            />
          </View>
        </View>

        <View style={styles.nextStepCard}>
          <View style={styles.nextStepTop}>
            <View style={styles.nextStepIcon}>
              <Ionicons name="document-text-outline" size={19} color="#7d2837" />
            </View>
            <View>
              <Text style={styles.nextStepEyebrow}>NEXT STEP</Text>
              <Text style={styles.nextStepTitle}>Create their first order</Text>
            </View>
          </View>
          <Text style={styles.nextStepDescription}>
            Choose a style type and set the delivery date after saving this client.
          </Text>
          <TouchableOpacity
            style={styles.continueRow}
            onPress={() => setContinueToOrder((enabled) => !enabled)}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: continueToOrder }}
          >
            <View style={styles.checkBox}>
              {continueToOrder ? (
                <Ionicons name="checkmark" size={14} color="#fff" />
              ) : null}
            </View>
            <Text style={styles.continueText}>Continue to create order</Text>
            <Ionicons name="chevron-forward" size={17} color="#7d2837" />
          </TouchableOpacity>
        </View>

        <Text style={styles.fieldLabel}>Tailor notes</Text>
        <TextInput
          style={[styles.input, styles.notesField]}
          value={values.notes}
          onChangeText={(text) => updateValue('notes', text)}
          placeholder="Notes for this client"
          placeholderTextColor="#a99b96"
          multiline
          accessibilityLabel="Tailor notes"
        />

        <TouchableOpacity
          style={styles.reminderRow}
          onPress={() => setSendReminders((enabled) => !enabled)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: sendReminders }}
        >
          <View style={styles.checkBox}>
            {sendReminders ? (
              <Ionicons name="checkmark" size={14} color="#fff" />
            ) : null}
          </View>
          <Text style={styles.reminderText}>Send appointment reminders</Text>
          <Ionicons name="notifications-outline" size={16} color="#9b8c87" />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={saveClient}
          accessibilityRole="button"
        >
          <Ionicons name="person-add-outline" size={17} color="#fffdf9" />
          <Text style={styles.primaryButtonText}>Add client</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
