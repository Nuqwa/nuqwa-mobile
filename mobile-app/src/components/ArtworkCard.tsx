import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';

interface Artwork {
  id: string;
  title: string;
  artist?: {
    name: string;
    verified?: boolean;
  };
  price: number;
  imageUrl: string;
  likes: number;
  isLiked?: boolean;
}

interface ArtworkCardProps {
  artwork: Artwork;
  style?: ViewStyle;
  onPress?: () => void;
  onLike?: () => void;
}

export default function ArtworkCard({ artwork, style, onPress, onLike }: ArtworkCardProps) {
  return (
    <TouchableOpacity style={[styles.container, style]} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: artwork.imageUrl || 'https://via.placeholder.com/200' }}
          style={styles.image}
          resizeMode="cover"
        />
        <TouchableOpacity style={styles.likeButton} onPress={onLike}>
          <Ionicons
            name={artwork.isLiked ? 'heart' : 'heart-outline'}
            size={20}
            color={artwork.isLiked ? theme.colors.error : 'white'}
          />
        </TouchableOpacity>
      </View>
      
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={2}>
          {artwork.title || 'عمل فني'}
        </Text>
        
        <View style={styles.artistRow}>
          <Text style={styles.artistName} numberOfLines={1}>
            {artwork.artist?.name || 'فنان'}
          </Text>
          {artwork.artist?.verified && (
            <Ionicons name="checkmark-circle" size={14} color={theme.colors.primary} />
          )}
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.price}>
            {artwork.price?.toLocaleString('ar-SA') || '0'} ﷼
          </Text>
          <View style={styles.likesContainer}>
            <Ionicons name="heart-outline" size={12} color={theme.colors.onSurfaceVariant} />
            <Text style={styles.likesText}>
              {artwork.likes || 0}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
    ...theme.shadows.sm,
  },
  imageContainer: {
    position: 'relative',
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: theme.colors.surfaceVariant,
  },
  likeButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: theme.spacing.md,
  },
  title: {
    fontSize: 16,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: 4,
    lineHeight: 20,
  },
  artistRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
    gap: 4,
  },
  artistName: {
    fontSize: 14,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    flex: 1,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontSize: 16,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.primary,
  },
  likesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  likesText: {
    fontSize: 12,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
  },
});