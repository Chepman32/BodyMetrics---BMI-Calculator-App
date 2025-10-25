import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AnimatedCard } from '../../components/animated/AnimatedCard';
import { LightColors, DarkColors } from '../../constants/colors';
import { Typography } from '../../constants/typography';
import { Metrics } from '../../constants/metrics';
import { useSettingsStore } from '../../store/settingsStore';
import { useUserStore } from '../../store/userStore';
import { useBMIStore } from '../../store/bmiStore';
import { usePremiumStore } from '../../store/premiumStore';

export const SettingsScreen = ({ navigation, isDarkMode = false }) => {
  const colors = isDarkMode ? DarkColors : LightColors;

  // Settings store
  const theme = useSettingsStore((state) => state.settings.theme);
  const units = useSettingsStore((state) => state.settings.units);
  const notifications = useSettingsStore((state) => state.settings.notifications.enabled);
  const hapticFeedback = useSettingsStore((state) => state.settings.hapticFeedback);

  const setTheme = useSettingsStore((state) => state.setTheme);
  const setUnits = useSettingsStore((state) => state.setUnits);
  const toggleNotifications = useSettingsStore((state) => state.toggleNotifications);
  const toggleHapticFeedback = useSettingsStore((state) => state.toggleHapticFeedback);
  const resetSettings = useSettingsStore((state) => state.resetSettings);

  // User store
  const userName = useUserStore((state) => state.user.name);
  const isPremium = usePremiumStore((state) => state.isPremium);

  // BMI store
  const clearHistory = useBMIStore((state) => state.clearHistory);
  const exportData = useBMIStore((state) => state.exportData);

  const handleClearHistory = () => {
    Alert.alert(
      'Clear History',
      'Are you sure you want to delete all BMI history? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            clearHistory();
            Alert.alert('Success', 'History cleared successfully');
          },
        },
      ]
    );
  };

  const handleExportData = () => {
    const data = exportData();
    // In a real app, this would open a share sheet
    Alert.alert('Export Data', 'Data exported successfully');
  };

  const handleResetSettings = () => {
    Alert.alert(
      'Reset Settings',
      'Are you sure you want to reset all settings to default?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Reset',
          style: 'destructive',
          onPress: () => {
            resetSettings();
            Alert.alert('Success', 'Settings reset successfully');
          },
        },
      ]
    );
  };

  const renderSettingRow = ({
    icon,
    title,
    value,
    onPress,
    showChevron = true,
    rightComponent,
  }) => (
    <TouchableOpacity
      style={[styles.settingRow, { borderBottomColor: colors.border }]}
      onPress={onPress}
      disabled={!onPress && !rightComponent}
    >
      <View style={styles.settingLeft}>
        <Text style={styles.settingIcon}>{icon}</Text>
        <Text style={[styles.settingTitle, { color: colors.textPrimary }]}>
          {title}
        </Text>
      </View>
      <View style={styles.settingRight}>
        {value && (
          <Text style={[styles.settingValue, { color: colors.textSecondary }]}>
            {value}
          </Text>
        )}
        {rightComponent}
        {showChevron && !rightComponent && (
          <Text style={[styles.chevron, { color: colors.textSecondary }]}>
            ›
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderSection = (title, children) => (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
        {title}
      </Text>
      <AnimatedCard style={styles.sectionCard} isDarkMode={isDarkMode}>
        {children}
      </AnimatedCard>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
      edges={['top']}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Text style={{ fontSize: 24 }}>←</Text>
        </TouchableOpacity>
        <Text style={[styles.title, { color: colors.textPrimary }]}>
          Settings
        </Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Section */}
        {renderSection(
          'PROFILE',
          <>
            {renderSettingRow({
              icon: '👤',
              title: 'Name',
              value: userName || 'Not set',
              onPress: () => {
                // Navigate to profile edit
              },
            })}
            {renderSettingRow({
              icon: '👑',
              title: 'Premium',
              value: isPremium ? 'Active' : 'Free',
              onPress: () => navigation.navigate('Premium'),
            })}
          </>
        )}

        {/* Appearance Section */}
        {renderSection(
          'APPEARANCE',
          <>
            {renderSettingRow({
              icon: '🎨',
              title: 'Theme',
              value: theme.charAt(0).toUpperCase() + theme.slice(1),
              onPress: () => {
                // Show theme picker
                const themes = ['light', 'dark', 'auto'];
                const currentIndex = themes.indexOf(theme);
                const nextIndex = (currentIndex + 1) % themes.length;
                setTheme(themes[nextIndex]);
              },
            })}
            {renderSettingRow({
              icon: '📏',
              title: 'Units',
              value: units === 'metric' ? 'Metric' : 'Imperial',
              onPress: () => {
                setUnits(units === 'metric' ? 'imperial' : 'metric');
              },
            })}
          </>
        )}

        {/* Notifications Section */}
        {renderSection(
          'NOTIFICATIONS',
          <>
            {renderSettingRow({
              icon: '🔔',
              title: 'Notifications',
              showChevron: false,
              rightComponent: (
                <Switch
                  value={notifications}
                  onValueChange={toggleNotifications}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor="#FFFFFF"
                />
              ),
            })}
            {renderSettingRow({
              icon: '📳',
              title: 'Haptic Feedback',
              showChevron: false,
              rightComponent: (
                <Switch
                  value={hapticFeedback}
                  onValueChange={toggleHapticFeedback}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor="#FFFFFF"
                />
              ),
            })}
          </>
        )}

        {/* Data & Privacy Section */}
        {renderSection(
          'DATA & PRIVACY',
          <>
            {renderSettingRow({
              icon: '📤',
              title: 'Export Data',
              onPress: handleExportData,
            })}
            {renderSettingRow({
              icon: '🗑️',
              title: 'Clear History',
              onPress: handleClearHistory,
            })}
          </>
        )}

        {/* About Section */}
        {renderSection(
          'ABOUT',
          <>
            {renderSettingRow({
              icon: 'ℹ️',
              title: 'App Version',
              value: '1.0.0',
              showChevron: false,
            })}
            {renderSettingRow({
              icon: '⭐',
              title: 'Rate App',
              onPress: () => {
                Alert.alert('Thank You', 'Thank you for your feedback!');
              },
            })}
            {renderSettingRow({
              icon: '📧',
              title: 'Contact Support',
              onPress: () => {
                Alert.alert(
                  'Contact Support',
                  'Email: support@bodymetrics.app'
                );
              },
            })}
          </>
        )}

        {/* Danger Zone */}
        {renderSection(
          'DANGER ZONE',
          <>
            {renderSettingRow({
              icon: '🔄',
              title: 'Reset Settings',
              onPress: handleResetSettings,
            })}
          </>
        )}

        <View style={{ height: Metrics.spacing.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Metrics.screenPadding.horizontal,
    paddingVertical: Metrics.spacing.base,
  },
  backButton: {
    padding: Metrics.spacing.sm,
  },
  title: {
    ...Typography.h2,
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Metrics.screenPadding.horizontal,
  },
  section: {
    marginTop: Metrics.spacing.lg,
  },
  sectionTitle: {
    ...Typography.bodySmall,
    fontWeight: '700',
    marginBottom: Metrics.spacing.sm,
    marginLeft: Metrics.spacing.xs,
  },
  sectionCard: {
    padding: 0,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Metrics.spacing.md,
    paddingHorizontal: Metrics.spacing.base,
    borderBottomWidth: 0.5,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    fontSize: 20,
    marginRight: Metrics.spacing.md,
  },
  settingTitle: {
    ...Typography.bodyLarge,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValue: {
    ...Typography.bodyMedium,
    marginRight: Metrics.spacing.sm,
  },
  chevron: {
    fontSize: 20,
    marginLeft: Metrics.spacing.xs,
  },
});
