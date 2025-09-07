import React, { memo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { getTypeColor } from '../utils/colorUtils';

interface TypeBadgeProps {
  typeName: string;
}

export const TypeBadge: React.FC<TypeBadgeProps> = memo(({ typeName }) => {
  const typeColor = getTypeColor(typeName);
  
  return (
    <View style={[styles.typeBadge, { borderColor: typeColor }]}>
      <Text style={[styles.typeText, { color: typeColor }]}>{typeName.toUpperCase()}</Text>
    </View>
  );
});

TypeBadge.displayName = 'TypeBadge';

const styles = StyleSheet.create({
  typeBadge: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 2,
    backgroundColor: 'transparent',
  },
  typeText: {
    fontWeight: '600',
    fontSize: 14,
    textAlign: 'center',
  },
});
