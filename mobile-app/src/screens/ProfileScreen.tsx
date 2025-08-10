import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme';
import { useAuth } from '../context/AuthContext';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { user, logout } = useAuth();

  const profileStats = [
    { label: user?.role === 'artist' ? 'أعمالي' : 'مشترياتي', value: '24' },
    { label: 'الإعجابات', value: '156' },
    { label: 'المتابعون', value: '89' },
    { label: 'المتابَعون', value: '67' },
  ];

  const menuItems = [
    {
      icon: 'person-outline',
      title: 'تحرير الملف الشخصي',
      onPress: () => {},
    },
    {
      icon: 'notifications-outline',
      title: 'الإشعارات',
      onPress: () => navigation.navigate('Notifications' as never),
    },
    {
      icon: 'heart-outline',
      title: 'المفضلة',
      onPress: () => {},
    },
    {
      icon: 'bookmark-outline',
      title: 'المحفوظات',
      onPress: () => {},
    },
    {
      icon: 'settings-outline',
      title: 'الإعدادات',
      onPress: () => {},
    },
    {
      icon: 'help-circle-outline',
      title: 'المساعدة والدعم',
      onPress: () => {},
    },
    {
      icon: 'information-circle-outline',
      title: 'حول التطبيق',
      onPress: () => {},
    },
  ];

  const handleLogout = () => {
    logout();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>الملف الشخصي</Text>
          <TouchableOpacity style={styles.settingsButton}>
            <Ionicons name="settings-outline" size={24} color={theme.colors.onSurface} />
          </TouchableOpacity>
        </View>

        {/* Profile Info */}
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            {user?.profileImageUrl ? (
              <Image
                source={{ uri: user.profileImageUrl }}
                style={styles.avatar}
              />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Ionicons name="person" size={40} color={theme.colors.primary} />
              </View>
            )}
            <TouchableOpacity style={styles.editAvatarButton}>
              <Ionicons name="camera" size={16} color="white" />
            </TouchableOpacity>
          </View>

          <Text style={styles.userName}>
            {user?.firstName} {user?.lastName}
          </Text>
          
          <View style={styles.userRole}>
            <Text style={styles.roleText}>
              {user?.role === 'artist' ? 'فنان' : 'مجمع'}
            </Text>
            {user?.verified && (
              <Ionicons name="checkmark-circle" size={16} color={theme.colors.primary} />
            )}
          </View>

          <Text style={styles.userBio}>
            {user?.role === 'artist' 
              ? 'فنان سعودي مبدع، متخصص في الفن المعاصر والتراث الأصيل'
              : 'محب للفن السعودي وجامع للأعمال الفنية المتميزة'
            }
          </Text>

          {/* Stats */}
          <View style={styles.statsContainer}>
            {profileStats.map((stat, index) => (
              <View key={index} style={styles.statItem}>
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.quickActionButton}>
            <Ionicons name="add-circle-outline" size={20} color={theme.colors.primary} />
            <Text style={styles.quickActionText}>
              {user?.role === 'artist' ? 'رفع عمل جديد' : 'إضافة للمفضلة'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.quickActionButton}>
            <Ionicons name="share-outline" size={20} color={theme.colors.primary} />
            <Text style={styles.quickActionText}>مشاركة الملف</Text>
          </TouchableOpacity>
        </View>

        {/* Menu Items */}
        <View style={styles.menuSection}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.onPress}
            >
              <View style={styles.menuItemLeft}>
                <View style={styles.menuIcon}>
                  <Ionicons name={item.icon as any} size={20} color={theme.colors.primary} />
                </View>
                <Text style={styles.menuItemText}>{item.title}</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.onSurfaceVariant} />
            </TouchableOpacity>
          ))}
        </View>

        {/* Achievements */}
        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>الإنجازات</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.achievementsList}>
              {[
                { icon: 'trophy', title: 'فنان مميز', desc: '100+ إعجاب' },
                { icon: 'star', title: 'محبوب', desc: 'عمل مختار' },
                { icon: 'people', title: 'مؤثر', desc: '50+ متابع' },
              ].map((achievement, index) => (
                <View key={index} style={styles.achievementCard}>
                  <View style={[styles.achievementIcon, { backgroundColor: `${theme.colors.primary}20` }]}>
                    <Ionicons name={achievement.icon as any} size={24} color={theme.colors.primary} />
                  </View>
                  <Text style={styles.achievementTitle}>{achievement.title}</Text>
                  <Text style={styles.achievementDesc}>{achievement.desc}</Text>
                </View>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={20} color={theme.colors.error} />
          <Text style={styles.logoutText}>تسجيل الخروج</Text>
        </TouchableOpacity>

        {/* App Version */}
        <Text style={styles.versionText}>الإصدار 1.0.0</Text>
      </ScrollView>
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
  settingsButton: {
    padding: theme.spacing.sm,
  },
  profileSection: {
    backgroundColor: 'white',
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    alignItems: 'center',
    ...theme.shadows.sm,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: theme.spacing.md,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  avatarPlaceholder: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: `${theme.colors.primary}20`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editAvatarButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  userName: {
    fontSize: 20,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: 4,
  },
  userRole: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: theme.spacing.sm,
  },
  roleText: {
    fontSize: 14,
    color: theme.colors.primary,
    fontFamily: theme.fonts.medium.fontFamily,
  },
  userBio: {
    fontSize: 14,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: theme.spacing.lg,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.primary,
  },
  statLabel: {
    fontSize: 12,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    marginTop: 2,
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  quickActionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.sm,
    ...theme.shadows.sm,
  },
  quickActionText: {
    fontSize: 14,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.primary,
  },
  menuSection: {
    backgroundColor: 'white',
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.outline,
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: `${theme.colors.primary}15`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 16,
    fontFamily: theme.fonts.default.fontFamily,
    color: theme.colors.onSurface,
  },
  achievementsSection: {
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: 18,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: theme.spacing.md,
  },
  achievementsList: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  achievementCard: {
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    alignItems: 'center',
    width: 100,
    ...theme.shadows.sm,
  },
  achievementIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.sm,
  },
  achievementTitle: {
    fontSize: 12,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
    textAlign: 'center',
    marginBottom: 2,
  },
  achievementDesc: {
    fontSize: 10,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    textAlign: 'center',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${theme.colors.error}10`,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.lg,
    gap: theme.spacing.sm,
  },
  logoutText: {
    fontSize: 16,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.error,
  },
  versionText: {
    fontSize: 12,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },
});