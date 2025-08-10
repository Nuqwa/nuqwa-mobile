import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from 'react-query';
import { theme } from '../theme';
import { apiService } from '../services/apiService';
import LoadingSpinner from '../components/LoadingSpinner';

const categories = [
  { id: 'all', title: 'الكل', icon: 'library-outline' },
  { id: 'architecture', title: 'العمارة', icon: 'business-outline' },
  { id: 'textiles', title: 'المنسوجات', icon: 'shirt-outline' },
  { id: 'crafts', title: 'الحرف', icon: 'hammer-outline' },
  { id: 'calligraphy', title: 'الخط العربي', icon: 'create-outline' },
  { id: 'pottery', title: 'الفخار', icon: 'wine-outline' },
];

export default function HeritageScreen() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Fetch heritage items
  const { data: heritageItems, isLoading, refetch } = useQuery(
    ['heritage', selectedCategory],
    () => apiService.getHeritageItems({
      category: selectedCategory !== 'all' ? selectedCategory : undefined,
    })
  );

  const renderHeritageItem = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.heritageCard}>
      <Image
        source={{ uri: item.imageUrl || 'https://via.placeholder.com/300x200' }}
        style={styles.heritageImage}
        resizeMode="cover"
      />
      <View style={styles.heritageContent}>
        <View style={styles.heritageHeader}>
          <Text style={styles.heritageTitle} numberOfLines={2}>
            {item.title || 'عنصر تراثي'}
          </Text>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryBadgeText}>
              {item.category || 'تراث'}
            </Text>
          </View>
        </View>
        <Text style={styles.heritageDescription} numberOfLines={3}>
          {item.description || 'وصف العنصر التراثي السعودي وأهميته الثقافية'}
        </Text>
        <View style={styles.heritageFooter}>
          <Text style={styles.heritageRegion}>
            {item.region || 'المملكة العربية السعودية'}
          </Text>
          <Text style={styles.heritageDate}>
            {item.period || 'القرن العشرين'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>التراث السعودي</Text>
        <TouchableOpacity style={styles.searchButton}>
          <Ionicons name="search-outline" size={24} color={theme.colors.onSurface} />
        </TouchableOpacity>
      </View>

      {/* Hero Section */}
      <View style={styles.heroSection}>
        <Text style={styles.heroTitle}>اكتشف تراثنا الأصيل</Text>
        <Text style={styles.heroSubtitle}>
          رحلة عبر التاريخ لاستكشاف الفنون والحرف التقليدية السعودية
        </Text>
      </View>

      {/* Categories */}
      <View style={styles.categoriesSection}>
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

      {/* Heritage Items */}
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <FlatList
          data={heritageItems || []}
          renderItem={renderHeritageItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.heritageList}
          showsVerticalScrollIndicator={false}
          onRefresh={refetch}
          refreshing={isLoading}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="library-outline" size={64} color={theme.colors.onSurfaceVariant} />
              <Text style={styles.emptyTitle}>لا توجد عناصر تراثية</Text>
              <Text style={styles.emptyDescription}>
                جرب تغيير التصنيف أو عد لاحقاً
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
  searchButton: {
    padding: theme.spacing.sm,
  },
  heroSection: {
    backgroundColor: theme.colors.heritageTeal,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
  },
  heroTitle: {
    fontSize: 20,
    fontFamily: theme.fonts.bold.fontFamily,
    color: 'white',
    marginBottom: theme.spacing.sm,
  },
  heroSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontFamily: theme.fonts.default.fontFamily,
    lineHeight: 20,
  },
  categoriesSection: {
    marginBottom: theme.spacing.md,
  },
  categoriesRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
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
  heritageList: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  heritageCard: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    marginBottom: theme.spacing.md,
    ...theme.shadows.md,
  },
  heritageImage: {
    width: '100%',
    height: 200,
    backgroundColor: theme.colors.surfaceVariant,
  },
  heritageContent: {
    padding: theme.spacing.md,
  },
  heritageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  heritageTitle: {
    flex: 1,
    fontSize: 18,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.onSurface,
    marginRight: theme.spacing.sm,
    lineHeight: 24,
  },
  categoryBadge: {
    backgroundColor: `${theme.colors.heritageTeal}20`,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
  },
  categoryBadgeText: {
    fontSize: 12,
    color: theme.colors.heritageTeal,
    fontFamily: theme.fonts.medium.fontFamily,
  },
  heritageDescription: {
    fontSize: 14,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    lineHeight: 20,
    marginBottom: theme.spacing.md,
  },
  heritageFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  heritageRegion: {
    fontSize: 12,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
  },
  heritageDate: {
    fontSize: 12,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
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