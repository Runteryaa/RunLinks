import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet, Modal } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/useTheme';
import { ThemeMode } from '../../constants/theme';

export const ThemeSwitcher: React.FC = () => {
  const { theme, themeMode, setThemeMode, isDark } = useTheme();
  const [showModal, setShowModal] = useState(false);

  const options: { mode: ThemeMode; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { mode: 'light', label: 'Light', icon: 'sunny' },
    { mode: 'dark', label: 'Dark', icon: 'moon' },
    { mode: 'system', label: 'System', icon: 'phone-portrait' },
  ];

  const handleSelect = (mode: ThemeMode) => {
    setThemeMode(mode);
    setShowModal(false);
  };

  const getCurrentIcon = () => {
    const option = options.find(o => o.mode === themeMode);
    return option?.icon || 'sunny';
  };

  return (
    <>
      <Pressable
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: theme.colors.surface },
          pressed && { opacity: 0.7 },
        ]}
        onPress={() => setShowModal(true)}
      >
        <Ionicons name={getCurrentIcon()} size={20} color={theme.colors.text} />
      </Pressable>

      <Modal visible={showModal} transparent animationType="fade" onRequestClose={() => setShowModal(false)}>
        <Pressable style={styles.overlay} onPress={() => setShowModal(false)}>
          <Pressable
            style={[styles.modalContainer, { backgroundColor: theme.colors.surface }]}
            onPress={(e) => e.stopPropagation()}
          >
            <Text style={[styles.modalTitle, { color: theme.colors.text }]}>Theme</Text>

            {options.map((option) => (
              <Pressable
                key={option.mode}
                style={({ pressed }) => [
                  styles.option,
                  {
                    backgroundColor: themeMode === option.mode ? theme.colors.primaryDark : 'transparent',
                    borderColor: theme.colors.border,
                  },
                  pressed && { opacity: 0.7 },
                ]}
                onPress={() => handleSelect(option.mode)}
              >
                <View style={styles.optionContent}>
                  <Ionicons
                    name={option.icon}
                    size={24}
                    color={themeMode === option.mode ? theme.colors.surface : theme.colors.text}
                  />
                  <Text
                    style={[
                      styles.optionLabel,
                      {
                        color: themeMode === option.mode ? theme.colors.surface : theme.colors.text,
                      },
                    ]}
                  >
                    {option.label}
                  </Text>
                </View>
                {themeMode === option.mode && (
                  <Ionicons name="checkmark" size={24} color={theme.colors.surface} />
                )}
              </Pressable>
            ))}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalContainer: {
    width: '100%',
    maxWidth: 320,
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 8,
    borderWidth: 1,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  optionLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
});
