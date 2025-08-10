import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { SearchBar } from 'react-native-elements';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from 'react-query';
import { theme } from '../theme';
import { apiService } from '../services/apiService';
import ArtworkCard from '../components/ArtworkCard';
import LoadingSpinner from '../components/LoadingSpinner';

const recentSearches = [
  'الخط العربي',
  'اللوحات المعاصرة',
  'الفن التشكيلي',
  'التراث السعودي',
];

const trendingSearches = [
  'أحمد الراشد',
  'فاطمة الزهراء',
  'محمد الغامدي',
  'الفن الرقمي',
];

const suggestedArtists = [
  { id: '1', name: 'أحمد الراشد', artworks: 24, verified: true },
  { id: '2', name: 'فاطمة الزهراء', artworks: 18, verified: true },
  { id: '3', name: 'محمد الغامدي', artworks: 32, verified: false },
  { id: '4', name: 'نورا السالم', artworks: 15, verified: true },
];

export default function SearchScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'artworks' | 'artists' | 'heritage'>('artworks');

  // Fetch search results
  const { data: searchResults, isLoading } = useQuery(
    ['search', searchQuery, activeTab],
    () => apiService.search(searchQuery, { type: activeTab }),
    {
      enabled: searchQuery.trim().length > 0,
    }
  );

  const tabs = [
    { id: 'artworks', title: 'الأعمال', icon: 'image-outline' },
    { id: 'artists', title: 'الفنانين', icon: 'people-outline' },
    { id: 'heritage', title: 'التراث', icon: 'library-outline' },
  ];

  const renderSearchResult = ({ item }: { item: any }) => {
    if (activeTab === 'artworks') {
      return (
        <View style={styles.artworkWrapper}>
          <ArtworkCard artwork={item} />
        </View>
      );
    }

    if (activeTab === 'artists') {
      return (
        <TouchableOpacity style={styles.artistCard}>
          <View style={styles.artistAvatar}>
            <Ionicons name="person" size={24} color={theme.colors.primary} />
          </View>
          <View style={styles.artistInfo}>
            <View style={styles.artistHeader}>
              <Text style={styles.artistName}>{item.name}</Text>
              {item.verified && (
                <Ionicons name="checkmark-circle" size={16} color={theme.colors.primary} />
              )}
            </View>
            <Text style={styles.artistWorks}>{item.artworksCount} عمل فني</Text>
          </View>
          <TouchableOpacity style={styles.followButton}>
            <Text style={styles.followButtonText}>متابعة</Text>
          </TouchableOpacity>
        </TouchableOpacity>
      );
    }

    // Heritage items
    return (
      <View style={styles.heritageCard}>
        <Text style={styles.heritageTitle}>{item.title}</Text>
        <Text style={styles.heritageDescription}>{item.description}</Text>
      </View>
    );
  };

  const renderRecentSearch = (search: string, index: number) => (
    <TouchableOpacity
      key={index}
      style={styles.searchTag}
      onPress={() => setSearchQuery(search)}
    >
      <Ionicons name="time-outline" size={14} color={theme.colors.onSurfaceVariant} />
      <Text style={styles.searchTagText}>{search}</Text>
    </TouchableOpacity>
  );

  const renderTrendingSearch = (search: string, index: number) => (
    <TouchableOpacity
      key={index}
      style={styles.trendingTag}
      onPress={() => setSearchQuery(search)}
    >
      <Ionicons name="trending-up-outline" size={14} color={theme.colors.primary} />
      <Text style={styles.trendingTagText}>{search}</Text>
    </TouchableOpacity>
  );

  const renderSuggestedArtist = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.suggestedArtistCard}>
      <View style={styles.artistAvatar}>
        <Ionicons name="person" size={20} color={theme.colors.primary} />
      </View>
      <View style={styles.artistInfo}>
        <View style={styles.artistHeader}>
          <Text style={styles.artistName}>{item.name}</Text>
          {item.verified && (
            <Ionicons name="checkmark-circle" size={14} color={theme.colors.primary} />
          )}
        </View>
        <Text style={styles.artistWorks}>{item.artworks} عمل</Text>
      </View>
      <TouchableOpacity style={styles.miniFollowButton}>
        <Ionicons name="add" size={16} color={theme.colors.primary} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>البحث</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <SearchBar
          placeholder="ابحث عن الأعمال الفنية والفنانين..."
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

      {searchQuery.trim().length > 0 ? (
        <View style={styles.resultsContainer}>
          {/* Tabs */}
          <View style={styles.tabsContainer}>
            {tabs.map((tab) => (
              <TouchableOpacity
                key={tab.id}
                style={[
                  styles.tab,
                  activeTab === tab.id && styles.tabActive
                ]}
                onPress={() => setActiveTab(tab.id as any)}
              >
                <Ionicons
                  name={tab.icon as any}
                  size={18}
                  color={activeTab === tab.id ? theme.colors.primary : theme.colors.onSurfaceVariant}
                />
                <Text style={[
                  styles.tabText,
                  activeTab === tab.id && styles.tabTextActive
                ]}>
                  {tab.title}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Results */}
          {isLoading ? (
            <LoadingSpinner />
          ) : (
            <FlatList
              data={searchResults || []}
              renderItem={renderSearchResult}
              keyExtractor={(item) => item.id}
              contentContainerStyle={styles.resultsList}
              showsVerticalScrollIndicator={false}
              numColumns={activeTab === 'artworks' ? 2 : 1}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Ionicons name="search-outline" size={64} color={theme.colors.onSurfaceVariant} />
                  <Text style={styles.emptyTitle}>لا توجد نتائج</Text>
                  <Text style={styles.emptyDescription}>
                    جرب البحث بكلمات مختلفة
                  </Text>
                </View>
              }
            />
          )}
        </View>
      ) : (
        <View style={styles.exploreContainer}>
          {/* Recent Searches */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>عمليات البحث الأخيرة</Text>
            <View style={styles.tagsContainer}>
              {recentSearches.map(renderRecentSearch)}
            </View>
          </View>

          {/* Trending */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>الأكثر بحثاً</Text>
            <View style={styles.tagsContainer}>
              {trendingSearches.map(renderTrendingSearch)}
            </View>
          </View>

          {/* Suggested Artists */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>فنانون مقترحون</Text>
            <FlatList
              data={suggestedArtists}
              renderItem={renderSuggestedArtist}
              keyExtractor={(item) => item.id}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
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
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.onSurface,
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
  resultsContainer: {
    flex: 1,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.sm,
    gap: theme.spacing.xs,
  },
  tabActive: {
    borderBottomWidth: 2,
    borderBottomColor: theme.colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontFamily: theme.fonts.default.fontFamily,
    color: theme.colors.onSurfaceVariant,
  },
  tabTextActive: {
    color: theme.colors.primary,
    fontFamily: theme.fonts.medium.fontFamily,
  },
  resultsList: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  artworkWrapper: {
    flex: 1,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  artistCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  artistAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: `${theme.colors.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  artistInfo: {
    flex: 1,
  },
  artistHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 2,
  },
  artistName: {
    fontSize: 16,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
  },
  artistWorks: {
    fontSize: 14,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
  },
  followButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
  },
  followButtonText: {
    fontSize: 14,
    color: 'white',
    fontFamily: theme.fonts.medium.fontFamily,
  },
  heritageCard: {
    backgroundColor: 'white',
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  heritageTitle: {
    fontSize: 16,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: theme.spacing.sm,
  },
  heritageDescription: {
    fontSize: 14,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    lineHeight: 20,
  },
  exploreContainer: {
    flex: 1,
    paddingHorizontal: theme.spacing.md,
  },
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: theme.spacing.md,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  searchTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    gap: theme.spacing.xs,
    ...theme.shadows.sm,
  },
  searchTagText: {
    fontSize: 14,
    color: theme.colors.onSurface,
    fontFamily: theme.fonts.default.fontFamily,
  },
  trendingTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: `${theme.colors.primary}15`,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    gap: theme.spacing.xs,
  },
  trendingTagText: {
    fontSize: 14,
    color: theme.colors.primary,
    fontFamily: theme.fonts.medium.fontFamily,
  },
  suggestedArtistCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  miniFollowButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: `${theme.colors.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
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