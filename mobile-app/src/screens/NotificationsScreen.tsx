import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useQuery } from 'react-query';
import { theme } from '../theme';
import { apiService } from '../services/apiService';
import LoadingSpinner from '../components/LoadingSpinner';

const mockNotifications = [
  {
    id: '1',
    type: 'like',
    title: 'إعجاب جديد',
    message: 'أحمد الراشد أعجب بعملك "صحراء الذهب"',
    time: '5 دقائق',
    read: false,
    icon: 'heart',
    iconColor: theme.colors.error,
  },
  {
    id: '2',
    type: 'follow',
    title: 'متابع جديد',
    message: 'فاطمة الزهراء بدأت في متابعتك',
    time: '1 ساعة',
    read: false,
    icon: 'person-add',
    iconColor: theme.colors.primary,
  },
  {
    id: '3',
    type: 'sale',
    title: 'عملية بيع جديدة',
    message: 'تم بيع عملك "نجوم الرياض" بنجاح',
    time: '3 ساعات',
    read: true,
    icon: 'card',
    iconColor: theme.colors.success,
  },
  {
    id: '4',
    type: 'comment',
    title: 'تعليق جديد',
    message: 'محمد الغامدي علق على عملك "تراث السعودية"',
    time: '1 يوم',
    read: true,
    icon: 'chatbubble',
    iconColor: theme.colors.digitalTurquoise,
  },
  {
    id: '5',
    type: 'auction',
    title: 'مزاد منتهي',
    message: 'انتهى المزاد على عملك "أضواء المدينة"',
    time: '2 يوم',
    read: true,
    icon: 'hammer',
    iconColor: theme.colors.warning,
  },
];

export default function NotificationsScreen() {
  const navigation = useNavigation();

  // Fetch notifications
  const { data: notifications = mockNotifications, isLoading } = useQuery(
    'notifications',
    () => apiService.getNotifications(),
    {
      // Use mock data if API fails
      onError: () => mockNotifications,
    }
  );

  const handleNotificationPress = (notification: any) => {
    // Mark as read
    if (!notification.read) {
      apiService.markNotificationAsRead(notification.id).catch(() => {});
    }

    // Navigate based on notification type
    switch (notification.type) {
      case 'like':
      case 'comment':
        // Navigate to artwork detail
        break;
      case 'follow':
        // Navigate to profile
        break;
      case 'sale':
      case 'auction':
        // Navigate to sales/orders
        break;
    }
  };

  const renderNotification = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={[
        styles.notificationCard,
        !item.read && styles.notificationCardUnread
      ]}
      onPress={() => handleNotificationPress(item)}
    >
      <View style={[styles.notificationIcon, { backgroundColor: `${item.iconColor}20` }]}>
        <Ionicons name={item.icon} size={20} color={item.iconColor} />
      </View>
      
      <View style={styles.notificationContent}>
        <Text style={[
          styles.notificationTitle,
          !item.read && styles.notificationTitleUnread
        ]}>
          {item.title}
        </Text>
        <Text style={styles.notificationMessage}>
          {item.message}
        </Text>
        <Text style={styles.notificationTime}>
          {item.time}
        </Text>
      </View>

      {!item.read && <View style={styles.unreadIndicator} />}
      
      <TouchableOpacity style={styles.moreButton}>
        <Ionicons name="ellipsis-horizontal" size={20} color={theme.colors.onSurfaceVariant} />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color={theme.colors.onSurface} />
        </TouchableOpacity>
        
        <View style={styles.headerTitle}>
          <Text style={styles.title}>الإشعارات</Text>
          {unreadCount > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadBadgeText}>{unreadCount}</Text>
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.settingsButton}>
          <Ionicons name="settings-outline" size={24} color={theme.colors.onSurface} />
        </TouchableOpacity>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterTabs}>
        <TouchableOpacity style={[styles.filterTab, styles.filterTabActive]}>
          <Text style={[styles.filterTabText, styles.filterTabTextActive]}>
            الكل
          </Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTab}>
          <Text style={styles.filterTabText}>غير مقروءة</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTab}>
          <Text style={styles.filterTabText}>المبيعات</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.filterTab}>
          <Text style={styles.filterTabText}>المتابعون</Text>
        </TouchableOpacity>
      </View>

      {/* Notifications List */}
      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <FlatList
          data={notifications}
          renderItem={renderNotification}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.notificationsList}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="notifications-outline" size={64} color={theme.colors.onSurfaceVariant} />
              <Text style={styles.emptyTitle}>لا توجد إشعارات</Text>
              <Text style={styles.emptyDescription}>
                ستظهر إشعاراتك هنا عندما يتفاعل المستخدمون مع أعمالك
              </Text>
            </View>
          }
        />
      )}

      {/* Mark All as Read */}
      {unreadCount > 0 && (
        <View style={styles.actionBar}>
          <TouchableOpacity style={styles.markAllButton}>
            <Ionicons name="checkmark-done" size={20} color={theme.colors.primary} />
            <Text style={styles.markAllButtonText}>
              تعيين الكل كمقروء ({unreadCount})
            </Text>
          </TouchableOpacity>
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
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
  },
  backButton: {
    padding: theme.spacing.sm,
  },
  headerTitle: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
  },
  title: {
    fontSize: 20,
    fontFamily: theme.fonts.bold.fontFamily,
    color: theme.colors.onSurface,
  },
  unreadBadge: {
    backgroundColor: theme.colors.error,
    borderRadius: 10,
    width: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  unreadBadgeText: {
    fontSize: 12,
    color: 'white',
    fontFamily: theme.fonts.bold.fontFamily,
  },
  settingsButton: {
    padding: theme.spacing.sm,
  },
  filterTabs: {
    flexDirection: 'row',
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  filterTab: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.surfaceVariant,
  },
  filterTabActive: {
    backgroundColor: theme.colors.primary,
  },
  filterTabText: {
    fontSize: 14,
    fontFamily: theme.fonts.default.fontFamily,
    color: theme.colors.onSurface,
  },
  filterTabTextActive: {
    color: 'white',
    fontFamily: theme.fonts.medium.fontFamily,
  },
  notificationsList: {
    paddingHorizontal: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: 'white',
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    borderRadius: theme.borderRadius.lg,
    ...theme.shadows.sm,
  },
  notificationCardUnread: {
    backgroundColor: `${theme.colors.primary}05`,
    borderLeftWidth: 3,
    borderLeftColor: theme.colors.primary,
  },
  notificationIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  notificationContent: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 16,
    fontFamily: theme.fonts.medium.fontFamily,
    color: theme.colors.onSurface,
    marginBottom: 2,
  },
  notificationTitleUnread: {
    fontFamily: theme.fonts.bold.fontFamily,
  },
  notificationMessage: {
    fontSize: 14,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
    lineHeight: 20,
    marginBottom: 4,
  },
  notificationTime: {
    fontSize: 12,
    color: theme.colors.onSurfaceVariant,
    fontFamily: theme.fonts.default.fontFamily,
  },
  unreadIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.primary,
    marginTop: 4,
    marginRight: theme.spacing.sm,
  },
  moreButton: {
    padding: theme.spacing.xs,
  },
  actionBar: {
    backgroundColor: 'white',
    padding: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.outline,
  },
  markAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  markAllButtonText: {
    fontSize: 16,
    color: theme.colors.primary,
    fontFamily: theme.fonts.medium.fontFamily,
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
    paddingHorizontal: theme.spacing.lg,
  },
});