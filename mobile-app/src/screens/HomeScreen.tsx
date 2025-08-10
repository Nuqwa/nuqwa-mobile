import React, { useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Dimensions,
  RefreshControl,
  TouchableOpacity,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from 'react-query';
import { theme } from '../theme';
import { useAuth } from '../context/AuthContext';
import { apiService } from '../services/apiService';
import ArtworkCard from '../components/ArtworkCard';
import LoadingSpinner from '../components/LoadingSpinner';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const navigation = useNavigation();
  const { user } = useAuth();
  const scrollViewRef = useRef<ScrollView>(null);
  
  const [refreshing, setRefreshing] = React.useState(false);

  // Fetch featured artworks
  const { data: featuredArtworks = [], isLoading: loadingArtworks, refetch: refetchArtworks } = useQuery(
    'featuredArtworks',
    () => apiService.getArtworks({ featured: true, limit: 10 }),
    { retry: false }
  );

  // Fetch heritage highlights
  const { data: heritageHighlights = [], isLoading: loadingHeritage, refetch: refetchHeritage } = useQuery(
    'heritageHighlights',
    () => apiService.getHeritageItems({ featured: true, limit: 5 }),
    { retry: false }
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([refetchArtworks(), refetchHeritage()]);
    setRefreshing(false);
  };

  const quickActions = [
    {
      icon: 'storefront-outline',
      title: 'تصفح الأعمال',
      subtitle: 'اكتشف أعمالاً جديدة',
      color: theme.colors.heritageTeal,
      onPress: () => navigation.navigate('Marketplace' as never),
    },
    {
      icon: 'library-outline',
      title: 'التراث السعودي',
      subtitle: 'استكشف تراثنا',
      color: theme.colors.desertClay,
      onPress: () => navigation.navigate('Heritage' as never),
    },
    {
      icon: 'search-outline',
      title: 'البحث',
      subtitle: 'ابحث عن فنانين',
      color: theme.colors.digitalTurquoise,
      onPress: () => navigation.navigate('Search' as never),
    },
    {
      icon: 'camera-outline',
      title: 'رفع عمل',
      subtitle: 'شارك إبداعك',
      color: theme.colors.warning,
      onPress: () => {}, // TODO: Navigate to upload screen
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <LinearGradient
          colors={[theme.colors.heritageTeal, theme.colors.digitalTurquoise]}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <View style={styles.welcomeSection}>
              <Text style={styles.welcomeText}>مرحباً، {user?.firstName}</Text>
              <Text style={styles.roleText}>
                {user?.role === 'artist' ? 'فنان موهوب' : 'مجمع متميز'}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.notificationButton}
              onPress={() => navigation.navigate('Notifications' as never)}
            >
              <Ionicons name="notifications-outline" size={24} color="white" />
              <View style={styles.notificationBadge}>
                <Text style={styles.notificationBadgeText}>3</Text>
              </View>
            </TouchableOpacity>
          </View>
          
          {/* User Stats */}
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>24</Text>
              <Text style={styles.statLabel}>
                {user?.role === 'artist' ? 'أعمالي' : 'مشترياتي'}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>156</Text>
              <Text style={styles.statLabel}>إعجاب</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>89</Text>
              <Text style={styles.statLabel}>متابع</Text>
            </View>
          </View>
        </LinearGradient>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>إجراءات سريعة</Text>
          <View style={styles.quickActionsGrid}>
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.quickActionCard, { backgroundColor: action.color + '15' }]}
                onPress={action.onPress}
              >
                <View style={[styles.quickActionIcon, { backgroundColor: action.color }]}>
                  <Ionicons name={action.icon as any} size={24} color="white" />
                </View>
                <Text style={styles.quickActionTitle}>{action.title}</Text>
                <Text style={styles.quickActionSubtitle}>{action.subtitle}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Artworks */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>أعمال مميزة</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Marketplace' as never)}>
              <Text style={styles.seeAllText}>عرض الكل</Text>
            </TouchableOpacity>
          </View>
          
          {loadingArtworks ? (
            <LoadingSpinner />
          ) : (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {featuredArtworks?.map((artwork: any, index: number) => (
                <ArtworkCard
                  key={artwork.id || index}
                  artwork={artwork}
                  style={[styles.artworkCard, { marginLeft: index === 0 ? 16 : 8 }]}
                  onPress={() => navigation.navigate('ArtworkDetail' as never, { id: artwork.id } as never)}
                />
              ))}
            </ScrollView>
          )}
        </View>

        {/* Heritage Highlights */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>من التراث السعودي</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Heritage' as never)}>
              <Text style={styles.seeAllText}>عرض الكل</Text>
            </TouchableOpacity>
          </View>
          
          {loadingHeritage ? (
            <LoadingSpinner />
          ) : (
            <View style={styles.heritageGrid}>
              {heritageHighlights?.map((item: any, index: number) => (
                <TouchableOpacity
                  key={item.id || index}
                  style={styles.heritageCard}
                >
                  <Image
                    source={{ uri: item.imageUrl || 'https://via.placeholder.com/200' }}
                    style={styles.heritageImage}
                  />
                  <View style={styles.heritageContent}>
                    <Text style={styles.heritageTitle}>{item.title || 'عنصر تراثي'}</Text>
                    <Text style={styles.heritageDescription}>
                      {item.description || 'وصف العنصر التراثي'}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Trending Artists */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>فنانون رائجون</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {[1, 2, 3, 4, 5].map((artist, index) => (
              <TouchableOpacity key={index} style={styles.artistCard}>
                <View style={styles.artistAvatar}>
                  <Ionicons name="person" size={30} color={theme.colors.heritageTeal} />
                </View>
                <Text style={styles.artistName}>أحمد الراشد</Text>
                <Text style={styles.artistWorks}>24 عمل</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
    paddingHorizontal: theme.spacing.md,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  welcomeSection: {
    flex: 1,
  },
  welcomeText: {
    fontSize: 24,
    fontFamily: theme.fonts.bold.fontFamily,
    color: 'white',
    marginBottom: 4,
  },
  roleText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: theme.fonts.default.fontFamily,
  },
  notificationButton: {
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: -6,
    right: -6,
    backgroundColor: theme.colors.error,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notificationBadgeText: {
    color: 'white',
    fontSize: 12,
    fontFamily: theme.fonts.bold.fontFamily,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontFamily: theme.fonts.bold.fontFamily,
    color: 'white',
  },
  statLabel: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    fontFamily: theme.fonts.default.fontFamily,
  },
  section: {
    marginVertical: theme.spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.onSurface,
  },
  seeAllText: {
    fontSize: 16,
    color: theme.colors.heritageTeal,
    fontFamily: theme.fonts.medium.fontFamily,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.md,
  },
  quickActionCard: {
    width: (width - theme.spacing.md * 3) / 2,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
  },
  quickActionIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  quickActionTitle: {
    fontSize: 16,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: 4,
  },
  quickActionSubtitle: {
    fontSize: 12,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    textAlign: 'center',
  },
  artworkCard: {
    width: 200,
    marginRight: theme.spacing.sm,
  },
  heritageGrid: {
    paddingHorizontal: theme.spacing.md,
    gap: theme.spacing.md,
  },
  heritageCard: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    ...theme.shadows.sm,
    marginBottom: theme.spacing.sm,
  },
  heritageImage: {
    width: '100%',
    height: 120,
    backgroundColor: theme.colors.surfaceVariant,
  },
  heritageContent: {
    padding: theme.spacing.md,
  },
  heritageTitle: {
    fontSize: 16,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: 4,
  },
  heritageDescription: {
    fontSize: 14,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    lineHeight: 20,
  },
  artistCard: {
    alignItems: 'center',
    marginRight: theme.spacing.md,
    marginLeft: theme.spacing.md,
  },
  artistAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  artistName: {
    fontSize: 14,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: 2,
  },
  artistWorks: {
    fontSize: 12,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
  },
});