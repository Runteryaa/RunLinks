import React, { useState, useEffect } from 'react';
import { lightTheme } from '../constants/theme';
import { View, Text, FlatList, StyleSheet, Dimensions, Platform } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { SearchBar, CategoryFilter, AppCard, DealModal, DealDetailsModal, ThemeSwitcher } from '../components';
import { useReferrals } from '../hooks/useReferrals';
import { useTheme } from '../hooks/useTheme';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { theme, isDark } = useTheme();
  const {
    apps,
    categories,
    selectedCategory,
    searchQuery,
    selectedApp,
    selectedDeal,
    handleSearch,
    handleCategorySelect,
    openAppDeals,
    closeAppDeals,
    openDealDetails,
    closeDealDetails,
    toggleDealUsed,
  } = useReferrals();

  const [dimensions, setDimensions] = useState(Dimensions.get('window'));

  useEffect(() => {
    const updateDimensions = () => {
      setDimensions(Dimensions.get('window'));
    };
    updateDimensions();
    const subscription = Dimensions.addEventListener('change', updateDimensions);
    return () => subscription?.remove();
  }, []);

  const screenWidth = Math.max(1, dimensions.width);
  const numColumns = screenWidth >= 1024 ? 3 : screenWidth >= 600 ? 2 : 1;
  const cardWidth = Math.max(1, (screenWidth - theme.spacing.md * 2 - theme.spacing.md * (numColumns - 1)) / numColumns);

  return (
    <SafeAreaView style={[styles.container, { paddingTop: insets.top, backgroundColor: theme.colors.background }]} edges={['top']}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Text style={[styles.title, { color: theme.colors.text }]}>Referral Deals</Text>
          <Text style={[styles.subtitle, { color: theme.colors.textSecondary }]}>Find the best deals and save money</Text>
        </View>
        <ThemeSwitcher />
      </View>

      <View style={styles.searchContainer}>
        <SearchBar value={searchQuery} onChangeText={handleSearch} />
      </View>

      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={handleCategorySelect}
      />

      {apps.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>🔍</Text>
          <Text style={[styles.emptyText, { color: theme.colors.text }]}>No apps found</Text>
          <Text style={[styles.emptySubtext, { color: theme.colors.textSecondary }]}>Try adjusting your search or filter</Text>
        </View>
      ) : (
        <FlatList
          key={numColumns}
          data={apps}
          renderItem={({ item }) => (
            <View style={{ width: cardWidth }}>
              <AppCard app={item} onPress={openAppDeals} />
            </View>
          )}
          keyExtractor={(item) => item.id}
          numColumns={numColumns}
          columnWrapperStyle={numColumns > 1 ? styles.row : undefined}
          contentContainerStyle={[
            styles.listContent,
            { paddingBottom: Math.max(insets.bottom, theme.spacing.lg) },
          ]}
          showsVerticalScrollIndicator={false}
        />
      )}

      <DealModal 
        visible={!!selectedApp} 
        app={selectedApp} 
        onClose={closeAppDeals}
        onDealPress={openDealDetails}
      />
      
      <DealDetailsModal
        visible={!!selectedDeal}
        deal={selectedDeal}
        onClose={closeDealDetails}
        onToggleUsed={toggleDealUsed}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: lightTheme.spacing.lg,
    paddingTop: lightTheme.spacing.md,
    paddingBottom: lightTheme.spacing.md,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: lightTheme.spacing.md,
  },
  headerLeft: {
    flex: 1,
  },
  title: {
    fontSize: lightTheme.fontSize.xxxl,
    fontWeight: lightTheme.fontWeight.bold,
    marginBottom: lightTheme.spacing.xs,
  },
  subtitle: {
    fontSize: lightTheme.fontSize.md,
  },
  searchContainer: {
    paddingHorizontal: lightTheme.spacing.lg,
    paddingBottom: lightTheme.spacing.sm,
  },
  listContent: {
    padding: lightTheme.spacing.md,
  },
  row: {
    gap: lightTheme.spacing.md,
    marginBottom: lightTheme.spacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: lightTheme.spacing.xl,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: lightTheme.spacing.md,
  },
  emptyText: {
    fontSize: lightTheme.fontSize.xl,
    fontWeight: lightTheme.fontWeight.semibold,
    marginBottom: lightTheme.spacing.xs,
  },
  emptySubtext: {
    fontSize: lightTheme.fontSize.md,
    textAlign: 'center',
  },
});
