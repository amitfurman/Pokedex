import React, { useState, memo } from 'react';
import { TouchableOpacity, StyleSheet, Text, Modal, View } from 'react-native';
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { Colors } from '../constants/Colors';
import { SortType } from '../types/pokemon';

interface FilterButtonProps {
  onSortChange: (sort: SortType | null) => void;
  currentSort: SortType | null;
}

export const FilterButton: React.FC<FilterButtonProps> = memo(({
  onSortChange,
  currentSort,
}) => {
  const [showFilterModal, setShowFilterModal] = useState(false);

  const handleSortSelect = (sort: SortType) => {
    onSortChange(sort);
    setShowFilterModal(false);
  };

  const handleClearSort = () => {
    onSortChange(null);
    setShowFilterModal(false);
  };

  return (
    <>
      <TouchableOpacity 
        style={[styles.filterButton, currentSort && styles.filterButtonActive]}
        onPress={() => setShowFilterModal(true)}
      >
        <MaterialIcons 
          name="tune" 
          size={20} 
          color={currentSort ? Colors.white : Colors.navyTextPrimary} 
        />
      </TouchableOpacity>

      <Modal
        visible={showFilterModal}
        transparent
        animationType="fade"
        onRequestClose={() => setShowFilterModal(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setShowFilterModal(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Sort by</Text>
            
            {currentSort && (
              <TouchableOpacity
                style={styles.clearOption}
                onPress={handleClearSort}
              >
                <MaterialIcons name="clear" size={20} color={Colors.navyTextSecondary} />
                <Text style={styles.clearOptionText}>Clear Sort</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={[styles.filterOption, currentSort === 'name-asc' && styles.filterOptionActive]}
              onPress={() => handleSortSelect('name-asc')}
            >
              <MaterialCommunityIcons name="sort-alphabetical-ascending" size={20} color={Colors.navyTextPrimary} />
              <Text style={styles.filterOptionText}>Name A to Z</Text>
              {currentSort === 'name-asc' && (
                <MaterialIcons name="check" size={20} color={Colors.navyTextPrimary} />
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.filterOption, currentSort === 'name-desc' && styles.filterOptionActive]}
              onPress={() => handleSortSelect('name-desc')}
            >
              <MaterialCommunityIcons name="sort-alphabetical-descending" size={20} color={Colors.navyTextPrimary} />
              <Text style={styles.filterOptionText}>Name Z to A</Text>
              {currentSort === 'name-desc' && (
                <MaterialIcons name="check" size={20} color={Colors.navyTextPrimary} />
              )}
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
});

FilterButton.displayName = 'FilterButton';

const styles = StyleSheet.create({
  filterButton: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    shadowColor: Colors.navyTextPrimary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    height: 44,
    width: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterButtonActive: {
    backgroundColor: Colors.navyTextPrimary,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 20,
    minWidth: 250,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 4,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.navyTextPrimary,
    marginBottom: 16,
    textAlign: 'center',
  },
  clearOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 12,
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.lightGray,
  },
  clearOptionText: {
    flex: 1,
    fontSize: 16,
    color: Colors.navyTextSecondary,
    fontWeight: '500',
  },
  filterOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    gap: 12,
  },
  filterOptionActive: {
    backgroundColor: Colors.lightGray,
  },
  filterOptionText: {
    flex: 1,
    fontSize: 16,
    color: Colors.navyTextPrimary,
    fontWeight: '500',
  },
});
