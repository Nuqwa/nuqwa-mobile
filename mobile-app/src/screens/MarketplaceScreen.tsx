import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { SearchBar, Chip } from 'react-native-elements';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from 'react-query';
import { theme } from '../theme';
import { apiService } from '../services/apiService';
import ArtworkCard from '../components/ArtworkCard';
import LoadingSpinner from '../components/LoadingSpinner';

const categories = [
  { id: 'all', title: 'الكل', icon: 'grid-outline' },
  { id: 'painting', title: 'لوحات', icon: 'brush-outline' },
  { id: 'digital', title: 'فن رقمي', icon: 'phone-portrait-outline' },
  { id: 'calligraphy', title: 'خط عربي', icon: 'create-outline' },
  { id: 'sculpture', title: 'نحت', icon: 'cube-outline' },
  { id: 'photography', title: 'تصوير', icon: 'camera-outline' },
];

const sortOptions = [
  { id: 'newest', title: 'الأحدث' },
  { id: 'popular', title: 'الأكثر شعبية' },
  { id: 'price_low', title: 'السعر: من الأقل' },
  { id: 'price_high', title: 'السعر: من الأعلى' },
];

export default function MarketplaceScreen() {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  // Fetch artworks
  const { data: artworks, isLoading, refetch } = useQuery(
    ['artworks', selectedCategory, sortBy, searchQuery],
    () => apiService.getArtworks({
      category: selectedCategory !== 'all' ? selectedCategory : undefined,
      sort: sortBy,
      search: searchQuery || undefined,
    })
  );

  const handleLikeArtwork = async (artworkId: string) => {
    try {
      await apiService.likeArtwork(artworkId);
      refetch();
    } catch (error) {
      console.error('Failed to like artwork:', error);
    }
  };

  const renderArtwork = ({ item, index }: { item: any; index: number }) => (
    <View style={[
      styles.artworkWrapper,
      { marginRight: index % 2 === 0 ? theme.spacing.sm : 0 }
    ]}>
      <ArtworkCard
        artwork={item}
        onPress={() => navigation.navigate('ArtworkDetail' as never, { id: item.id } as never)}
        onLike={() => handleLikeArtwork(item.id)}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>السوق الفني</Text>
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Ionicons 
            name={showFilters ? 'close' : 'options-outline'} 
            size={24} 
            color={theme.colors.onSurface} 
          />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <SearchBar
          placeholder="ابحث عن الأعمال الفنية..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          platform="default"
          containerStyle={styles.searchBarContainer}
          inputContainerStyle={styles.searchBarInput}
          inputStyle={styles.searchBarText}
          searchIcon={{ name: 'search', color: theme.colors.onSurfaceVariant }}
          clearIcon={{ name: 'clear', color: theme.colors.onSurfaceVariant }}
        />
      </View>

      {/* Filters */}
      {showFilters && (
        <View style={styles.filtersContainer}>
          {/* Categories */}
          <View style={styles.filterSection}>
            <Text style={styles.filterTitle}>التصنيفات</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.categoriesRow}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category.id}
                    style={[
                      styles.categoryChip,
                      selectedCategory === category.id && styles.categoryChipSelected
                    ]}
                    onPress={() => setSelectedCategory(category.id)}
                  >
                    <Ionicons
                      name={category.icon as any}
                      size={16}
                      color={selectedCategory === category.id ? 'white' : theme.colors.onSurface}
                    />
                    <Text style={[
                      styles.categoryChipText,
                      selectedCategory === category.id && styles.categoryChipTextSelected
                    ]}>
                      {category.title}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* Sort Options */}
          <View style={styles.filterSection}>
            <Text style={styles.filterTitle}>ترتيب حسب</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.sortRow}>
                {sortOptions.map((option) => (
                  <TouchableOpacity
                    key={option.id}
                    style={[
                      styles.sortChip,
                      sortBy === option.id && styles.sortChipSelected
                    ]}
                    onPress={() => setSortBy(option.id)}
                  >
                    <Text style={[
                      styles.sortChipText,
                      sortBy === option.id && styles.sortChipTextSelected
                    ]}>
                      {option.title}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
        </View>
      )}

      {/* Artworks Grid */}
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <FlatList
          data={artworks || []}
          renderItem={renderArtwork}
          keyExtractor={(item) => item.id}
          numColumns={2}
          contentContainerStyle={styles.artworksList}
          showsVerticalScrollIndicator={false}
          onRefresh={refetch}
          refreshing={isLoading}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="storefront-outline" size={64} color={theme.colors.onSurfaceVariant} />
              <Text style={styles.emptyTitle}>لا توجد أعمال فنية</Text>
              <Text style={styles.emptyDescription}>
                جرب تغيير المرشحات أو البحث عن شيء آخر
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.onSurface,
  },
  filterButton: {
    padding: theme.spacing.sm,
  },
  searchContainer: {
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  searchBarContainer: {
    backgroundColor: 'transparent',
    borderTopWidth: 0,
    borderBottomWidth: 0,
    paddingHorizontal: 0,
  },
  searchBarInput: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  searchBarText: {
    fontFamily: theme.fonts.default.fontFamily,
    fontSize: 16,
    textAlign: 'right',
  },
  filtersContainer: {
    backgroundColor: 'white',
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    ...theme.shadows.sm,
  },
  filterSection: {
    marginBottom: theme.spacing.md,
  },
  filterTitle: {
    fontSize: 16,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: theme.spacing.sm,
  },
  categoriesRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  categoryChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceVariant,
    gap: theme.spacing.xs,
  },
  categoryChipSelected: {
    backgroundColor: theme.colors.heritageTeal,
  },
  categoryChipText: {
    fontSize: 14,
    fontFamily: theme.fonts.default.fontFamily,
    color: theme.colors.onSurface,
  },
  categoryChipTextSelected: {
    color: 'white',
  },
  sortRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  sortChip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceVariant,
  },
  sortChipSelected: {
    backgroundColor: theme.colors.heritageTeal,
  },
  sortChipText: {
    fontSize: 14,
    fontFamily: theme.fonts.default.fontFamily,
    color: theme.colors.onSurface,
  },
  sortChipTextSelected: {
    color: 'white',
  },
  artworksList: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  artworkWrapper: {
    flex: 1,
    marginBottom: theme.spacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: theme.spacing.xxl,
  },
  emptyTitle: {
    fontSize: 20,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.onSurface,
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  emptyDescription: {
    fontSize: 16,
    fontFamily: theme.fonts.default.fontFamily,
    color: theme.colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 22,
  },
});