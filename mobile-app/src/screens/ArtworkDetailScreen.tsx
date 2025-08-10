import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useQuery } from 'react-query';
import { theme } from '../theme';
import { apiService } from '../services/apiService';
import LoadingSpinner from '../components/LoadingSpinner';

const { width } = Dimensions.get('window');

export default function ArtworkDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { id } = route.params as { id: string };

  // Fetch artwork details
  const { data: artwork, isLoading } = useQuery(
    ['artwork', id],
    () => apiService.getArtwork(id)
  );

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (!artwork) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={64} color={theme.colors.error} />
          <Text style={styles.errorTitle}>عذراً، لم نتمكن من العثور على العمل الفني</Text>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>العودة</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.headerButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={24} color="white" />
          </TouchableOpacity>
          <View style={styles.headerActions}>
            <TouchableOpacity style={styles.headerButton}>
              <Ionicons name="share-outline" size={24} color="white" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.headerButton}>
              <Ionicons name="heart-outline" size={24} color="white" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Artwork Image */}
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: artwork.imageUrl || 'https://via.placeholder.com/400x300' }}
            style={styles.artworkImage}
            resizeMode="cover"
          />
        </View>

        {/* Content */}
        <View style={styles.content}>
          {/* Title and Price */}
          <View style={styles.titleSection}>
            <Text style={styles.artworkTitle}>{artwork.title || 'عمل فني'}</Text>
            <Text style={styles.artworkPrice}>
              {artwork.price?.toLocaleString('ar-SA') || '0'} ﷼
            </Text>
          </View>

          {/* Artist Info */}
          <TouchableOpacity style={styles.artistSection}>
            <View style={styles.artistAvatar}>
              <Ionicons name="person" size={20} color={theme.colors.primary} />
            </View>
            <View style={styles.artistInfo}>
              <View style={styles.artistHeader}>
                <Text style={styles.artistName}>
                  {artwork.artist?.name || 'فنان'}
                </Text>
                {artwork.artist?.verified && (
                  <Ionicons name="checkmark-circle" size={16} color={theme.colors.primary} />
                )}
              </View>
              <Text style={styles.artistDescription}>فنان سعودي معاصر</Text>
            </View>
            <TouchableOpacity style={styles.followButton}>
              <Text style={styles.followButtonText}>متابعة</Text>
            </TouchableOpacity>
          </TouchableOpacity>

          {/* Stats */}
          <View style={styles.statsSection}>
            <View style={styles.statItem}>
              <Ionicons name="heart-outline" size={18} color={theme.colors.error} />
              <Text style={styles.statText}>{artwork.likes || 0} إعجاب</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="eye-outline" size={18} color={theme.colors.onSurfaceVariant} />
              <Text style={styles.statText}>{artwork.views || 0} مشاهدة</Text>
            </View>
            <View style={styles.statItem}>
              <Ionicons name="bookmark-outline" size={18} color={theme.colors.onSurfaceVariant} />
              <Text style={styles.statText}>{artwork.saves || 0} حفظ</Text>
            </View>
          </View>

          {/* Description */}
          <View style={styles.descriptionSection}>
            <Text style={styles.sectionTitle}>وصف العمل</Text>
            <Text style={styles.description}>
              {artwork.description || 'هذا العمل الفني يجسد روح الثقافة السعودية الأصيلة ويعكس التراث العريق للمملكة العربية السعودية. يستخدم الفنان تقنيات معاصرة لإبراز جمال التراث والطبيعة السعودية.'}
            </Text>
          </View>

          {/* Details */}
          <View style={styles.detailsSection}>
            <Text style={styles.sectionTitle}>تفاصيل العمل</Text>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>النوع:</Text>
              <Text style={styles.detailValue}>{artwork.category || 'لوحة فنية'}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>الأبعاد:</Text>
              <Text style={styles.detailValue}>
                {artwork.dimensions || '50 × 70 سم'}
              </Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>الوسيط:</Text>
              <Text style={styles.detailValue}>{artwork.medium || 'ألوان زيتية'}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>سنة الإنتاج:</Text>
              <Text style={styles.detailValue}>
                {artwork.year || new Date().getFullYear()}
              </Text>
            </View>
          </View>

          {/* Related Artworks */}
          <View style={styles.relatedSection}>
            <Text style={styles.sectionTitle}>أعمال ذات صلة</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {[1, 2, 3, 4].map((item, index) => (
                <TouchableOpacity key={index} style={styles.relatedArtwork}>
                  <Image
                    source={{ uri: 'https://via.placeholder.com/150x120' }}
                    style={styles.relatedImage}
                  />
                  <Text style={styles.relatedTitle}>عمل فني مشابه</Text>
                  <Text style={styles.relatedPrice}>2,500 ﷼</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
        </View>
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <TouchableOpacity style={styles.secondaryButton}>
          <Ionicons name="chatbubble-outline" size={20} color={theme.colors.primary} />
          <Text style={styles.secondaryButtonText}>تواصل مع الفنان</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.primaryButton}>
          <Ionicons name="card-outline" size={20} color="white" />
          <Text style={styles.primaryButtonText}>شراء الآن</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  header: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingTop: 50,
    paddingBottom: theme.spacing.md,
    zIndex: 1,
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerActions: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  imageContainer: {
    width: width,
    height: width * 0.8,
  },
  artworkImage: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.surfaceVariant,
  },
  content: {
    padding: theme.spacing.md,
  },
  titleSection: {
    marginBottom: theme.spacing.lg,
  },
  artworkTitle: {
    fontSize: 24,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: theme.spacing.sm,
    lineHeight: 32,
  },
  artworkPrice: {
    fontSize: 20,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.primary,
  },
  artistSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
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
  artistDescription: {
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
  statsSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  statItem: {
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  statText: {
    fontSize: 12,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
  },
  descriptionSection: {
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: theme.spacing.md,
  },
  description: {
    fontSize: 16,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    lineHeight: 24,
  },
  detailsSection: {
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: theme.spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.outline,
  },
  detailLabel: {
    fontSize: 16,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
  },
  detailValue: {
    fontSize: 16,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
  },
  relatedSection: {
    marginBottom: theme.spacing.xl,
  },
  relatedArtwork: {
    width: 150,
    marginRight: theme.spacing.md,
  },
  relatedImage: {
    width: 150,
    height: 120,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.surfaceVariant,
    marginBottom: theme.spacing.sm,
  },
  relatedTitle: {
    fontSize: 14,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: 2,
  },
  relatedPrice: {
    fontSize: 14,
    color: theme.colors.primary,
    fontFamily: theme.fonts.bold.fontFamily,
  },
  actionButtons: {
    flexDirection: 'row',
    padding: theme.spacing.md,
    backgroundColor: 'white',
    borderTopWidth: 1,
    borderTopColor: theme.colors.outline,
    gap: theme.spacing.sm,
  },
  secondaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    gap: theme.spacing.sm,
  },
  secondaryButtonText: {
    fontSize: 16,
    color: theme.colors.primary,
    fontFamily: theme.fonts.medium.fontFamily,
  },
  primaryButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: theme.colors.primary,
    gap: theme.spacing.sm,
  },
  primaryButtonText: {
    fontSize: 16,
    color: 'white',
    fontFamily: theme.fonts.medium.fontFamily,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  errorTitle: {
    fontSize: 18,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.error,
    textAlign: 'center',
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  backButton: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
  },
  backButtonText: {
    fontSize: 16,
    color: 'white',
    fontFamily: theme.fonts.medium.fontFamily,
  },
});