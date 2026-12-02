import React from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { styles } from '../styles/searchBar.styles';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onFilterPress?: () => void;
  showFilter?: boolean;
}

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search clients...',
  onFilterPress,
  showFilter = true,
}: SearchBarProps): React.JSX.Element {
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={20} color="#9E958E" />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#9E958E"
      />
      {showFilter ? (
        <TouchableOpacity onPress={onFilterPress}>
          <Ionicons name="options-outline" size={20} color="#7A2033" />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

