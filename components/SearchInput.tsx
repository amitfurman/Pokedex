import React, { useState, useMemo, memo } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import debounce from 'lodash/debounce';

interface SearchInputProps {
  placeholder?: string;
  onSearchChange: (query: string) => void;
}

export const SearchInput: React.FC<SearchInputProps> = memo(({
  placeholder = 'Name or ID',
  onSearchChange,
}) => {
  const [inputValue, setInputValue] = useState('');

  const debouncedSearch = useMemo(
    () => debounce((query: string) => onSearchChange(query), 300),
    [onSearchChange]
  );

  const handleInputChange = (text: string) => {
    setInputValue(text);
    debouncedSearch(text);
  };

  return (
    <View style={styles.searchContainer}>
      <MaterialIcons
        name="search"
        size={20}
        color={Colors.navyTextSecondary}
      />
      <TextInput
        style={styles.input}
        value={inputValue}
        onChangeText={handleInputChange}
        placeholder={placeholder}
        placeholderTextColor={Colors.navyTextSecondary}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        keyboardType="default"
      />
    </View>
  );
});

SearchInput.displayName = 'SearchInput';

const styles = StyleSheet.create({
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    height: 44,
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: Colors.navyTextPrimary,
    fontWeight: '500',
    textAlign: 'left',
  },
});
