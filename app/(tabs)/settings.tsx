import { StyleSheet, View, Text, TouchableOpacity, ScrollView, Platform, Dimensions } from 'react-native';
import { Colors, Spacing, Typography, Elevation, Radius } from '@/constants/theme';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { router } from 'expo-router';
import { useAuthStore } from '@/src/store/authStore';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

interface SettingsItem {
  title: string;
  icon: string;
  route: string | null;
  color: string;
  adminOnly?: boolean;
  userOnly?: boolean;
}

interface SettingsSection {
  title: string;
  items: SettingsItem[];
}

export default function SettingsScreen() {
  const { user, logout } = useAuthStore();
  const isAdmin = user?.role?.toLowerCase() === 'admin';
  
  const sections: SettingsSection[] = [
    {
      title: 'Security & Access',
      items: [
        {
          title: 'Change Password',
          icon: 'lock.fill',
          route: '/settings/change-password',
          color: Colors.primary,
        },
        {
          title: 'Change MPIN',
          icon: 'key.fill',
          route: '/settings/change-mpin',
          color: '#6366f1', // Indigo
        },
        {
          title: 'User Management',
          icon: 'person.2.fill',
          route: '/settings/users',
          color: Colors.secondary,
          adminOnly: true,
        },
      ]
    },
    {
      title: 'Business Operations',
      items: [
        {
          title: 'Subscriptions',
          icon: 'star.fill',
          route: '/settings/subscriptions',
          color: '#f59e0b', // Amber
        },
        {
          title: 'Inventory & Products',
          icon: 'box.truck.fill',
          route: '/settings/products',
          color: '#0ea5e9', // Sky
          userOnly: true,
        },
        {
          title: 'Khata Management',
          icon: 'doc.text.fill',
          route: '/settings/khata',
          color: '#10b981', // Emerald
          userOnly: true,
        },
        {
          title: 'Tenant Management',
          icon: 'house.fill',
          route: '/settings/tenant',
          color: '#8b5cf6', // Violet
          userOnly: true,
        },
        {
          title: 'Audit Intelligence',
          icon: 'list.bullet.rectangle.fill',
          route: '/settings/audit-logs',
          color: '#64748b', // Slate
          adminOnly: true,
        },
      ]
    },
    {
      title: 'Support & Help',
      items: [
        {
          title: 'Support Helpdesk',
          icon: 'questionmark.circle.fill',
          route: '/settings/support',
          color: Colors.secondary,
        },
        {
          title: 'Legal & Privacy',
          icon: 'hand.raised.fill',
          route: null,
          color: '#94a3b8',
        },
      ]
    }
  ];

  const filteredSections = sections.map(section => ({
    ...section,
    items: section.items.filter(item => {
      if (item.adminOnly && !isAdmin) return false;
      if (item.userOnly && isAdmin) return false;
      return true;
    })
  })).filter(section => section.items.length > 0);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Premium Gradient Header */}
      <LinearGradient
        colors={[Colors.primary, '#1e3a8a', '#172554']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.header}
      >
        <View style={styles.profileSection}>
          <View style={styles.avatarWrapper}>
            <LinearGradient
              colors={['#3b82f6', '#2563eb']}
              style={styles.avatarGradient}
            >
              <Text style={styles.avatarText}>
                {user?.fullName?.charAt(0) || user?.username?.charAt(0) || 'U'}
              </Text>
            </LinearGradient>
            <View style={styles.statusDot} />
          </View>
          
          <View style={styles.profileInfo}>
            <View style={styles.nameRow}>
              <Text style={styles.userName} numberOfLines={1}>{user?.fullName || 'Business User'}</Text>
              <View style={[styles.roleBadge, { backgroundColor: isAdmin ? 'rgba(251, 191, 36, 0.2)' : 'rgba(16, 185, 129, 0.2)' }]}>
                <Text style={[styles.roleBadgeText, { color: isAdmin ? '#fbbf24' : '#10b981' }]}>
                  {isAdmin ? 'ADMIN' : 'USER'}
                </Text>
              </View>
            </View>
            <Text style={styles.userEmail}>{user?.username}</Text>
          </View>

          <TouchableOpacity style={styles.settingsIcon}>
            <IconSymbol name="pencil" size={18} color="rgba(255,255,255,0.8)" />
          </TouchableOpacity>
        </View>

        {/* Quick Stats / Overview */}
        <View style={styles.headerStats}>
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Status</Text>
            <Text style={styles.statValue}>Verified</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.statItem}>
            <Text style={styles.statLabel}>Member Since</Text>
            <Text style={styles.statValue}>May 2024</Text>
          </View>
        </View>
      </LinearGradient>

      <View style={styles.content}>
        {filteredSections.map((section, sIdx) => (
          <View key={sIdx} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.card}>
              {section.items.map((item, iIdx) => (
                <TouchableOpacity
                  key={iIdx}
                  style={[
                    styles.menuItem,
                    iIdx === section.items.length - 1 && { borderBottomWidth: 0 }
                  ]}
                  onPress={() => item.route ? router.push(item.route as any) : null}
                  activeOpacity={0.6}
                >
                  <View style={[styles.iconBox, { backgroundColor: `${item.color}15` }]}>
                    <IconSymbol name={item.icon as any} size={20} color={item.color} />
                  </View>
                  <Text style={styles.menuTitle}>{item.title}</Text>
                  <View style={styles.menuRight}>
                    <IconSymbol name="chevron.right" size={14} color={Colors.outline} />
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <TouchableOpacity 
          style={styles.logoutButton} 
          onPress={logout}
          activeOpacity={0.8}
        >
          <LinearGradient
            colors={['#fee2e2', '#fef2f2']}
            style={styles.logoutGradient}
          >
            <IconSymbol name="rectangle.portrait.and.arrow.right" size={20} color={Colors.error} />
            <Text style={styles.logoutText}>Secure Sign Out</Text>
          </LinearGradient>
        </TouchableOpacity>
        
        <View style={styles.footerInfo}>
          <Text style={styles.versionText}>mUdhaar Business Suite • v1.0.42</Text>
          <Text style={styles.copyrightText}>© 2024 Mudhaar Financial Systems</Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 70 : 50,
    paddingBottom: 30,
    paddingHorizontal: 24,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    ...Elevation.modal,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatarGradient: {
    width: 68,
    height: 68,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  avatarText: {
    fontSize: 28,
    fontWeight: '800',
    color: Colors.white,
  },
  statusDot: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: '#10b981',
    borderWidth: 3,
    borderColor: Colors.primary,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 18,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 4,
  },
  userName: {
    fontSize: 22,
    fontWeight: '800',
    color: Colors.white,
    maxWidth: width * 0.4,
  },
  roleBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  roleBadgeText: {
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  userEmail: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.5)',
    fontWeight: '500',
  },
  settingsIcon: {
    width: 40,
    height: 40,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 20,
    marginTop: 24,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  statLabel: {
    fontSize: 11,
    color: 'rgba(255,255,255,0.5)',
    textTransform: 'uppercase',
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 14,
    color: Colors.white,
    fontWeight: '700',
    marginTop: 2,
  },
  content: {
    padding: 20,
    marginTop: -20,
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#64748b',
    marginBottom: 14,
    marginLeft: 6,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 24,
    overflow: 'hidden',
    ...Elevation.card,
    borderWidth: 1,
    borderColor: '#f1f5f9',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  menuTitle: {
    flex: 1,
    fontSize: 16,
    color: '#1e293b',
    fontWeight: '700',
  },
  menuRight: {
    width: 24,
    height: 24,
    borderRadius: 8,
    backgroundColor: '#f8fafc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoutButton: {
    marginTop: 8,
    borderRadius: 24,
    overflow: 'hidden',
    ...Elevation.card,
  },
  logoutGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '800',
    color: Colors.error,
    marginLeft: 12,
  },
  footerInfo: {
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 40,
  },
  versionText: {
    color: '#94a3b8',
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  copyrightText: {
    color: '#cbd5e1',
    fontSize: 10,
    fontWeight: '500',
  }
});
