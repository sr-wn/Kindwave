import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { Category } from '../types';
import { categoryMeta, colors, radius, spacing } from '../constants/theme';

interface CategoryPillProps {
  category: Category | 'all';
  selected: boolean;
  onPress: () => void;
}

export function CategoryPill({ category, selected, onPress }: CategoryPillProps) {
  const meta = category === 'all' 
    ? { label: 'All', emoji: '', color: colors.cardBg }
    : categoryMeta[category as keyof typeof categoryMeta];

  return (
    <TouchableOpacity
      onPress={onPress}
      style={[
        styles.pill,
        selected && styles.selected,
        selected && { backgroundColor: colors.primary },
      ]}
    >
      <Text style={[styles.text, selected && styles.selectedText]}>
        {meta.emoji} {meta.label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.full,
    backgroundColor: colors.cardBg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selected: {
    borderWidth: 0,
  },
  text: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
  },
  selectedText: {
    color: '#FFFFFF',
  },
});
