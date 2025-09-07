import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';
import { MaterialIcons } from '@expo/vector-icons';
import { formatName } from '../utils/formatUtils';

interface AbilityItemProps {
  ability: {
    name: string;
    is_hidden: boolean;
    slot: number;
  };
}

export const AbilityItem: React.FC<AbilityItemProps> = memo(({ ability })  => {
  return (
    <View style={[
      styles.abilityItem,
      ability.is_hidden && styles.rareAbilityItem
    ]}>
      {ability.is_hidden && (
        <MaterialIcons name="star" size={16} color={Colors.white} />  
      )}
      <Text style={styles.abilityName}>
        {formatName(ability.name)}
      </Text>
    </View>
  );
});

AbilityItem.displayName = 'AbilityItem';

const styles = StyleSheet.create({
  abilityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.lightGray,
    paddingVertical: 8,
    paddingHorizontal: 10,
    gap: 4,
    borderRadius: 20,
  },
  rareAbilityItem: {
    backgroundColor: Colors.gold, 
  },
  abilityName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.white,
  },
});
