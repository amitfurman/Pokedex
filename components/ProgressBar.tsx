import React, { memo, useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors } from '../constants/Colors';

interface ProgressBarProps {
  label: string;
  value: number;
  maxValue?: number;
  showValue?: boolean;
}

const getProgressColor = (percentage: number) => {
  if (percentage >= 70) return Colors.progressGreen; 
  if (percentage >= 40) return Colors.progressOrange; 
  if (percentage >= 20) return Colors.progressYellow; 
  return Colors.progressRed; 
};

export const ProgressBar: React.FC<ProgressBarProps> = memo(({ 
  label, 
  value, 
  maxValue = 255, 
  showValue = true 
}) => {
  const { percentage, color } = useMemo(() => {
    const perc = Math.min((value / maxValue) * 100, 100);
    return {
      percentage: perc,
      color: getProgressColor(perc)
    };
  }, [value, maxValue]);

  return (
    <View>
      <Text style={styles.label}>
        {label.toUpperCase()}
      </Text>
      <View style={styles.barContainer}>
        <View style={styles.bar}>
          <View
            style={[
              styles.barFill,
              {
                width: `${percentage}%`,
                backgroundColor: color
              }
            ]}
          />
        </View>
        {showValue && (
          <Text style={styles.value}>{value}</Text>
        )}
      </View>
    </View>
  );
});

ProgressBar.displayName = 'ProgressBar';

const styles = StyleSheet.create({
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.navyTextPrimary,
    marginBottom: 4,
  },
  barContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  bar: {
    flex: 1,
    height: 12,
    backgroundColor: Colors.progressBarGray,
    borderRadius: 6,
  },
  barFill: {
    height: '100%',
    borderRadius: 6,
  },
  value: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.navyTextPrimary,
  },
});
