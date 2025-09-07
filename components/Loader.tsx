import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Colors } from '../constants/Colors';

interface LoaderProps {
  variant?: 'center' | 'footer';
  size?: 'small' | 'large';
  color?: string;
}

export const Loader: React.FC<LoaderProps> = ({ 
  variant = 'center',
  size = 'large',
  color = Colors.navyTextPrimary 
}) => {
  const containerStyle = variant === 'center' ? styles.centerContainer : styles.footerContainer;
  
  return (
    <View style={containerStyle}>
      <ActivityIndicator 
        size={size} 
        color={color}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  centerContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  footerContainer: {
    marginVertical: 20,
    alignItems: 'center',
  },
});
