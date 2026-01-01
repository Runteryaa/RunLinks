import React, { useState } from 'react';
import { Modal, View, Text, Pressable, StyleSheet, Platform, Linking, Share } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Clipboard from 'expo-clipboard';
import { Deal } from '../../services/referralService';
import { useTheme } from '../../hooks/useTheme';
import { lightTheme } from '../../constants/theme';

interface DealDetailsModalProps {
  visible: boolean;
  deal: Deal | null;
  onClose: () => void;
  onToggleUsed?: (dealId: string) => void;
}

export const DealDetailsModal: React.FC<DealDetailsModalProps> = ({ visible, deal, onClose, onToggleUsed }) => {
  const { theme } = useTheme();
  const [copied, setCopied] = useState(false);

  if (!deal) return null;

  const handleCopyCode = async () => {
    if (deal.referralCode) {
      await Clipboard.setStringAsync(deal.referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleOpenLink = async () => {
    if (deal.referralLink) {
      const supported = await Linking.canOpenURL(deal.referralLink);
      if (supported) {
        await Linking.openURL(deal.referralLink);
      }
    }
  };

  const handleShare = async () => {
    const shareContent = deal.referralCode
      ? `Check out this deal: ${deal.title}\nUse code: ${deal.referralCode}\nDiscount: ${deal.discount}`
      : `Check out this deal: ${deal.title}\nLink: ${deal.referralLink}\nDiscount: ${deal.discount}`;

    try {
      await Share.share({
        message: shareContent,
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const handleToggleUsed = () => {
    if (deal && onToggleUsed) {
      onToggleUsed(deal.id);
    }
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={[styles.overlay, { backgroundColor: theme.colors.modalOverlay }]} onPress={onClose}>
        <Pressable
          style={[styles.modalContainer, { backgroundColor: theme.colors.surface, shadowColor: theme.colors.text }]}
          onPress={(e) => e.stopPropagation()}
        >
          <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
            <Text style={[styles.title, { color: theme.colors.text }]}>{deal.title}</Text>
            <Pressable style={styles.closeButton} onPress={onClose}>
              <Ionicons name="close" size={24} color={theme.colors.text} />
            </Pressable>
          </View>

          <View style={styles.content}>
            <View style={styles.topBadges}>
              <View style={[styles.discountBadge, { backgroundColor: theme.colors.success }]}>
                <Text style={[styles.discountText, { color: lightTheme.colors.surface }]}>{deal.discount}</Text>
              </View>
              {deal.used && (
                <View style={[styles.usedBadge, { backgroundColor: theme.colors.textSecondary }]}>
                  <Ionicons name="checkmark-circle" size={18} color={lightTheme.colors.surface} />
                  <Text style={[styles.usedBadgeText, { color: lightTheme.colors.surface }]}>Used</Text>
                </View>
              )}
            </View>

            <Text style={[styles.description, { color: theme.colors.textSecondary }]}>{deal.description}</Text>

            {deal.referralCode && (
              <View style={styles.codeContainer}>
                <View style={[styles.codeBox, { backgroundColor: theme.colors.background, borderColor: theme.colors.primary }]}>
                  <Text style={[styles.codeLabel, { color: theme.colors.textSecondary }]}>Referral Code</Text>
                  <Text style={[styles.codeText, { color: theme.colors.primary }]}>{deal.referralCode}</Text>
                </View>
              </View>
            )}

            {deal.referralLink && (
              <View style={[styles.linkContainer, { backgroundColor: theme.colors.background }]}>
                <Text style={[styles.linkLabel, { color: theme.colors.textSecondary }]}>Referral Link</Text>
                <Text style={[styles.linkText, { color: theme.colors.primary }]} numberOfLines={2}>{deal.referralLink}</Text>
              </View>
            )}

            <View style={styles.buttonContainer}>
              {deal.referralCode && (
                <Pressable
                  style={({ pressed }) => [
                    styles.primaryButton,
                    { backgroundColor: copied ? theme.colors.success : theme.colors.primary },
                    pressed && styles.buttonPressed,
                  ]}
                  onPress={handleCopyCode}
                >
                  <Ionicons
                    name={copied ? 'checkmark' : 'copy'}
                    size={20}
                    color={lightTheme.colors.surface}
                  />
                  <Text style={[styles.primaryButtonText, { color: lightTheme.colors.surface }]}>
                    {copied ? 'Copied!' : 'Copy Code'}
                  </Text>
                </Pressable>
              )}

              {deal.referralLink && (
                <Pressable
                  style={({ pressed }) => [
                    styles.primaryButton,
                    { backgroundColor: theme.colors.primary },
                    pressed && styles.buttonPressed,
                  ]}
                  onPress={handleOpenLink}
                >
                  <Ionicons name="link" size={20} color={lightTheme.colors.surface} />
                  <Text style={[styles.primaryButtonText, { color: lightTheme.colors.surface }]}>Open Link</Text>
                </Pressable>
              )}

              <Pressable
                style={({ pressed }) => [
                  styles.secondaryButton,
                  { borderColor: theme.colors.primary },
                  pressed && styles.buttonPressed,
                ]}
                onPress={handleShare}
              >
                <Ionicons name="share-social" size={18} color={theme.colors.primary} />
                <Text style={[styles.secondaryButtonText, { color: theme.colors.primary }]}>Share Deal</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [
                  styles.markUsedButton,
                  { borderColor: deal.used ? theme.colors.textSecondary : theme.colors.success },
                  pressed && styles.buttonPressed,
                ]}
                onPress={handleToggleUsed}
              >
                <Ionicons 
                  name={deal.used ? 'close-circle-outline' : 'checkmark-circle-outline'} 
                  size={18} 
                  color={deal.used ? theme.colors.textSecondary : theme.colors.success} 
                />
                <Text style={[
                  styles.markUsedButtonText,
                  { color: deal.used ? theme.colors.textSecondary : theme.colors.success },
                ]}>
                  {deal.used ? 'Mark as Unused' : 'Mark as Used'}
                </Text>
              </Pressable>
            </View>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: lightTheme.spacing.lg,
  },
  modalContainer: {
    borderRadius: lightTheme.borderRadius.xl,
    width: '100%',
    maxWidth: 500,
    overflow: 'hidden',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: lightTheme.spacing.lg,
    borderBottomWidth: 1,
  },
  title: {
    fontSize: lightTheme.fontSize.xl,
    fontWeight: lightTheme.fontWeight.bold,
    flex: 1,
    marginRight: lightTheme.spacing.md,
  },
  closeButton: {
    padding: lightTheme.spacing.xs,
  },
  content: {
    padding: lightTheme.spacing.lg,
  },
  topBadges: {
    flexDirection: 'row',
    gap: lightTheme.spacing.sm,
    marginBottom: lightTheme.spacing.md,
  },
  discountBadge: {
    paddingHorizontal: lightTheme.spacing.md,
    paddingVertical: lightTheme.spacing.sm,
    borderRadius: lightTheme.borderRadius.md,
  },
  usedBadge: {
    paddingHorizontal: lightTheme.spacing.md,
    paddingVertical: lightTheme.spacing.sm,
    borderRadius: lightTheme.borderRadius.md,
    flexDirection: 'row',
    alignItems: 'center',
    gap: lightTheme.spacing.xs,
  },
  usedBadgeText: {
    fontSize: lightTheme.fontSize.md,
    fontWeight: lightTheme.fontWeight.bold,
  },
  discountText: {
    fontSize: lightTheme.fontSize.md,
    fontWeight: lightTheme.fontWeight.bold,
  },
  description: {
    fontSize: lightTheme.fontSize.md,
    lineHeight: 22,
    marginBottom: lightTheme.spacing.lg,
  },
  codeContainer: {
    marginBottom: lightTheme.spacing.lg,
  },
  codeBox: {
    padding: lightTheme.spacing.lg,
    borderRadius: lightTheme.borderRadius.md,
    borderWidth: 2,
    borderStyle: 'dashed',
  },
  codeLabel: {
    fontSize: lightTheme.fontSize.sm,
    fontWeight: lightTheme.fontWeight.medium,
    marginBottom: lightTheme.spacing.sm,
  },
  codeText: {
    fontSize: lightTheme.fontSize.xxl,
    fontWeight: lightTheme.fontWeight.bold,
    letterSpacing: 3,
    textAlign: 'center',
  },
  linkContainer: {
    padding: lightTheme.spacing.md,
    borderRadius: lightTheme.borderRadius.md,
    marginBottom: lightTheme.spacing.lg,
  },
  linkLabel: {
    fontSize: lightTheme.fontSize.sm,
    fontWeight: lightTheme.fontWeight.medium,
    marginBottom: lightTheme.spacing.sm,
  },
  linkText: {
    fontSize: lightTheme.fontSize.sm,
    fontWeight: lightTheme.fontWeight.medium,
  },
  buttonContainer: {
    gap: lightTheme.spacing.sm,
  },
  primaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: lightTheme.spacing.md,
    borderRadius: lightTheme.borderRadius.md,
    gap: lightTheme.spacing.sm,
  },
  primaryButtonText: {
    fontSize: lightTheme.fontSize.md,
    fontWeight: lightTheme.fontWeight.semibold,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: lightTheme.spacing.md,
    borderRadius: lightTheme.borderRadius.md,
    gap: lightTheme.spacing.sm,
  },
  secondaryButtonText: {
    fontSize: lightTheme.fontSize.md,
    fontWeight: lightTheme.fontWeight.semibold,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  markUsedButton: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: lightTheme.spacing.md,
    borderRadius: lightTheme.borderRadius.md,
    gap: lightTheme.spacing.sm,
  },
  markUsedButtonText: {
    fontSize: lightTheme.fontSize.md,
    fontWeight: lightTheme.fontWeight.semibold,
  },
});
