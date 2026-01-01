import React from 'react';
import { Modal, View, Text, Pressable, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { ReferralApp, Deal } from '../../services/referralService';
import { useTheme } from '../../hooks/useTheme';
import { lightTheme } from '../../constants/theme';

interface DealModalProps {
  visible: boolean;
  app: ReferralApp | null;
  onClose: () => void;
  onDealPress: (deal: Deal) => void;
}

export const DealModal: React.FC<DealModalProps> = ({ visible, app, onClose, onDealPress }) => {
  const { theme } = useTheme();

  if (!app) return null;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={[styles.overlay, { backgroundColor: theme.colors.overlay }]} onPress={onClose}>
        <Pressable style={[styles.modalContainer, { backgroundColor: theme.colors.background }]} onPress={(e) => e.stopPropagation()}>
          <LinearGradient
            colors={app.gradientColors}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.header}
          >
            <View style={styles.headerContent}>
              <Text style={styles.headerIcon}>{app.icon}</Text>
              <View style={styles.headerTextContainer}>
                <Text style={styles.headerTitle}>{app.name}</Text>
                <Text style={styles.headerSubtitle}>{app.deals.length} {app.deals.length === 1 ? 'deal' : 'deals'} available</Text>
              </View>
            </View>
            <Pressable style={styles.closeButton} onPress={onClose}>
              <Ionicons name="close" size={24} color={lightTheme.colors.surface} />
            </Pressable>
          </LinearGradient>

          <ScrollView style={styles.dealsContainer} showsVerticalScrollIndicator={false}>
            <Text style={[styles.sectionTitle, { color: theme.colors.textSecondary }]}>Select a deal to view details</Text>
            {app.deals.map((deal) => (
              <Pressable
                key={deal.id}
                style={({ pressed }) => [
                  styles.dealCard,
                  { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text },
                  pressed && styles.dealCardPressed,
                  deal.used && { opacity: 0.6, backgroundColor: theme.colors.surfaceHover },
                ]}
                onPress={() => onDealPress(deal)}
              >
                <View style={styles.dealHeader}>
                  <View style={styles.dealTitleContainer}>
                    <Text style={[styles.dealTitle, { color: theme.colors.text }, deal.used && { textDecorationLine: 'line-through', color: theme.colors.textSecondary }]}>
                      {deal.title}
                    </Text>
                    <View style={styles.badgeContainer}>
                      <View style={[styles.discountBadge, { backgroundColor: theme.colors.success }]}>
                        <Text style={[styles.discountText, { color: lightTheme.colors.surface }]}>{deal.discount}</Text>
                      </View>
                      {deal.used && (
                        <View style={[styles.usedBadge, { backgroundColor: theme.colors.textSecondary }]}>
                          <Ionicons name="checkmark-circle" size={16} color={lightTheme.colors.surface} />
                          <Text style={[styles.usedText, { color: lightTheme.colors.surface }]}>Used</Text>
                        </View>
                      )}
                    </View>
                  </View>
                  <Text style={[styles.dealDescription, { color: theme.colors.textSecondary }]}>{deal.description}</Text>
                </View>

                <View style={[styles.dealFooter, { borderTopColor: theme.colors.border }]}>
                  <View style={styles.dealTypeContainer}>
                    <Ionicons
                      name={deal.referralCode ? 'pricetag' : 'link'}
                      size={16}
                      color={theme.colors.primary}
                    />
                    <Text style={[styles.dealTypeText, { color: theme.colors.primary }]}>
                      {deal.referralCode ? 'Referral Code' : 'Referral Link'}
                    </Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color={theme.colors.textSecondary} />
                </View>
              </Pressable>
            ))}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalContainer: {
    borderTopLeftRadius: lightTheme.borderRadius.xl,
    borderTopRightRadius: lightTheme.borderRadius.xl,
    maxHeight: '85%',
    overflow: 'hidden',
  },
  header: {
    paddingTop: lightTheme.spacing.lg,
    paddingBottom: lightTheme.spacing.md,
    paddingHorizontal: lightTheme.spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: lightTheme.spacing.md,
    flex: 1,
  },
  headerIcon: {
    fontSize: 40,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: lightTheme.fontSize.xxl,
    fontWeight: lightTheme.fontWeight.bold,
    color: lightTheme.colors.surface,
    marginBottom: lightTheme.spacing.xs,
  },
  headerSubtitle: {
    fontSize: lightTheme.fontSize.sm,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: lightTheme.fontWeight.medium,
  },
  closeButton: {
    padding: lightTheme.spacing.xs,
  },
  dealsContainer: {
    padding: lightTheme.spacing.lg,
  },
  sectionTitle: {
    fontSize: lightTheme.fontSize.md,
    fontWeight: lightTheme.fontWeight.semibold,
    marginBottom: lightTheme.spacing.md,
  },
  dealCard: {
    borderRadius: lightTheme.borderRadius.lg,
    padding: lightTheme.spacing.lg,
    marginBottom: lightTheme.spacing.md,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  dealCardPressed: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  dealHeader: {
    marginBottom: lightTheme.spacing.md,
  },
  dealTitleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: lightTheme.spacing.sm,
  },
  dealTitle: {
    fontSize: lightTheme.fontSize.lg,
    fontWeight: lightTheme.fontWeight.bold,
    flex: 1,
    marginRight: lightTheme.spacing.sm,
  },
  badgeContainer: {
    flexDirection: 'row',
    gap: lightTheme.spacing.xs,
  },
  discountBadge: {
    paddingHorizontal: lightTheme.spacing.sm,
    paddingVertical: lightTheme.spacing.xs,
    borderRadius: lightTheme.borderRadius.sm,
  },
  discountText: {
    fontSize: lightTheme.fontSize.xs,
    fontWeight: lightTheme.fontWeight.semibold,
  },
  usedBadge: {
    paddingHorizontal: lightTheme.spacing.sm,
    paddingVertical: lightTheme.spacing.xs,
    borderRadius: lightTheme.borderRadius.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  usedText: {
    fontSize: lightTheme.fontSize.xs,
    fontWeight: lightTheme.fontWeight.semibold,
  },
  dealDescription: {
    fontSize: lightTheme.fontSize.sm,
    lineHeight: 20,
  },
  dealFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: lightTheme.spacing.md,
    borderTopWidth: 1,
  },
  dealTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: lightTheme.spacing.xs,
  },
  dealTypeText: {
    fontSize: lightTheme.fontSize.sm,
    fontWeight: lightTheme.fontWeight.medium,
  },
});
