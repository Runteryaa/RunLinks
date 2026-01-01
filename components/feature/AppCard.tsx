import React from 'react';
import { Text, Pressable, StyleSheet, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { ReferralApp } from '../../services/referralService';
import { useTheme } from '../../hooks/useTheme';
import { lightTheme } from '../../constants/theme';

interface AppCardProps {
  app: ReferralApp;
  onPress: (app: ReferralApp) => void;
}

export const AppCard: React.FC<AppCardProps> = ({ app, onPress }) => {
  const { theme } = useTheme();

  return (
    <Pressable
      style={({ pressed }) => [
        styles.container,
        { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text },
        pressed && styles.pressed,
      ]}
      onPress={() => onPress(app)}
    >
      <LinearGradient
        colors={app.gradientColors}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <Text style={styles.icon}>{app.icon}</Text>
        <Text style={styles.dealCount}>{app.deals.length} {app.deals.length === 1 ? 'deal' : 'deals'}</Text>
      </LinearGradient>
      
      <View style={styles.content}>
        <Text style={[styles.name, { color: theme.colors.text }]} numberOfLines={1}>{app.name}</Text>
        <Text style={[styles.description, { color: theme.colors.textSecondary }]} numberOfLines={2}>{app.description}</Text>
        
        <View style={styles.tagsContainer}>
          {app.tags.slice(0, 2).map((tag, index) => (
            <View key={index} style={[styles.tag, { backgroundColor: theme.colors.background }]}>
              <Text style={[styles.tagText, { color: theme.colors.primary }]}>{tag}</Text>
            </View>
          ))}
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: lightTheme.borderRadius.lg,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  gradient: {
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  icon: {
    fontSize: 48,
  },
  dealCount: {
    position: 'absolute',
    top: lightTheme.spacing.sm,
    right: lightTheme.spacing.sm,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingHorizontal: lightTheme.spacing.sm,
    paddingVertical: lightTheme.spacing.xs,
    borderRadius: lightTheme.borderRadius.sm,
    fontSize: lightTheme.fontSize.xs,
    fontWeight: lightTheme.fontWeight.semibold,
    color: lightTheme.colors.surface,
  },
  content: {
    padding: lightTheme.spacing.md,
  },
  name: {
    fontSize: lightTheme.fontSize.lg,
    fontWeight: lightTheme.fontWeight.bold,
    marginBottom: lightTheme.spacing.xs,
  },
  description: {
    fontSize: lightTheme.fontSize.sm,
    lineHeight: 20,
    marginBottom: lightTheme.spacing.sm,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: lightTheme.spacing.xs,
  },
  tag: {
    paddingHorizontal: lightTheme.spacing.sm,
    paddingVertical: lightTheme.spacing.xs,
    borderRadius: lightTheme.borderRadius.sm,
  },
  tagText: {
    fontSize: lightTheme.fontSize.xs,
    fontWeight: lightTheme.fontWeight.medium,
  },
});
