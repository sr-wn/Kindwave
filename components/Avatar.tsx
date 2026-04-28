import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { colors, radius } from '../constants/theme';

interface AvatarProps {
  uri?: string | null;
  size?: number;
  fallback?: string;
}

export function Avatar({ uri, size = 40, fallback = '👤' }: AvatarProps) {
  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2 }]}>
      {uri ? (
        <Image
          source={{ uri }}
          style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
        />
      ) : (
        <View style={[styles.fallback, { width: size, height: size, borderRadius: size / 2 }]}>
          <Text style={[styles.fallbackText, { fontSize: size * 0.5 }]}>{fallback}</Text>
        </View>
      )}
    </View>
  );
}

import { Text } from 'react-native';

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.border,
    overflow: 'hidden',
  },
  image: {
    resizeMode: 'cover',
  },
  fallback: {
    backgroundColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackText: {
    color: colors.textLight,
  },
});
