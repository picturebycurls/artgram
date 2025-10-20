
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Switch,
  Alert,
} from 'react-native';
import { colors, commonStyles } from '../styles/commonStyles';
import { IconSymbol } from '../components/IconSymbol';

interface SettingsScreenProps {
  onBack: () => void;
}

export default function SettingsScreen({ onBack }: SettingsScreenProps) {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSave, setAutoSave] = useState(true);
  const [publicProfile, setPublicProfile] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', style: 'destructive', onPress: () => console.log('Logout pressed') },
      ]
    );
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      'Delete Account',
      'This action cannot be undone. All your sketches and data will be permanently deleted.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => console.log('Delete account pressed') },
      ]
    );
  };

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    rightElement,
    showArrow = true 
  }: {
    icon: string;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    rightElement?: React.ReactNode;
    showArrow?: boolean;
  }) => (
    <Pressable style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingLeft}>
        <View style={styles.iconContainer}>
          <IconSymbol name={icon as any} size={20} color={colors.primary} />
        </View>
        <View style={styles.settingContent}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <View style={styles.settingRight}>
        {rightElement}
        {showArrow && !rightElement && (
          <IconSymbol name="chevron.right" size={16} color={colors.textSecondary} />
        )}
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable style={styles.backButton} onPress={onBack}>
          <IconSymbol name="arrow.left" size={24} color={colors.text} />
        </Pressable>
        <Text style={commonStyles.title}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          
          <SettingItem
            icon="person.crop.circle"
            title="Edit Profile"
            subtitle="Update your profile information"
            onPress={() => console.log('Edit profile pressed')}
          />
          
          <SettingItem
            icon="lock.fill"
            title="Privacy & Security"
            subtitle="Manage your privacy settings"
            onPress={() => console.log('Privacy pressed')}
          />
          
          <SettingItem
            icon="eye.fill"
            title="Public Profile"
            subtitle="Allow others to find your profile"
            rightElement={
              <Switch
                value={publicProfile}
                onValueChange={setPublicProfile}
                trackColor={{ false: colors.grey, true: colors.primary }}
                thumbColor={colors.backgroundAlt}
              />
            }
            showArrow={false}
          />
        </View>

        {/* Preferences Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          
          <SettingItem
            icon="bell.fill"
            title="Notifications"
            subtitle="Push notifications and alerts"
            rightElement={
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: colors.grey, true: colors.primary }}
                thumbColor={colors.backgroundAlt}
              />
            }
            showArrow={false}
          />
          
          <SettingItem
            icon="moon.fill"
            title="Dark Mode"
            subtitle="Switch to dark theme"
            rightElement={
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: colors.grey, true: colors.primary }}
                thumbColor={colors.backgroundAlt}
              />
            }
            showArrow={false}
          />
          
          <SettingItem
            icon="arrow.clockwise"
            title="Auto-Save Drafts"
            subtitle="Automatically save your work"
            rightElement={
              <Switch
                value={autoSave}
                onValueChange={setAutoSave}
                trackColor={{ false: colors.grey, true: colors.primary }}
                thumbColor={colors.backgroundAlt}
              />
            }
            showArrow={false}
          />
        </View>

        {/* Content Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Content</Text>
          
          <SettingItem
            icon="folder.fill"
            title="Manage Storage"
            subtitle="View and manage your sketches"
            onPress={() => console.log('Manage storage pressed')}
          />
          
          <SettingItem
            icon="square.and.arrow.down"
            title="Export Data"
            subtitle="Download your sketches and data"
            onPress={() => console.log('Export data pressed')}
          />
          
          <SettingItem
            icon="trash.fill"
            title="Clear Cache"
            subtitle="Free up storage space"
            onPress={() => console.log('Clear cache pressed')}
          />
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          
          <SettingItem
            icon="questionmark.circle.fill"
            title="Help & FAQ"
            subtitle="Get help and find answers"
            onPress={() => console.log('Help pressed')}
          />
          
          <SettingItem
            icon="envelope.fill"
            title="Contact Support"
            subtitle="Get in touch with our team"
            onPress={() => console.log('Contact support pressed')}
          />
          
          <SettingItem
            icon="star.fill"
            title="Rate SketchShare"
            subtitle="Leave a review in the app store"
            onPress={() => console.log('Rate app pressed')}
          />
          
          <SettingItem
            icon="info.circle.fill"
            title="About"
            subtitle="Version 1.0.0"
            onPress={() => console.log('About pressed')}
          />
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Actions</Text>
          
          <SettingItem
            icon="arrow.right.square"
            title="Logout"
            subtitle="Sign out of your account"
            onPress={handleLogout}
          />
          
          <Pressable style={styles.dangerItem} onPress={handleDeleteAccount}>
            <View style={styles.settingLeft}>
              <View style={[styles.iconContainer, styles.dangerIconContainer]}>
                <IconSymbol name="trash.fill" size={20} color={colors.backgroundAlt} />
              </View>
              <View style={styles.settingContent}>
                <Text style={[styles.settingTitle, styles.dangerText]}>Delete Account</Text>
                <Text style={styles.settingSubtitle}>Permanently delete your account</Text>
              </View>
            </View>
            <IconSymbol name="chevron.right" size={16} color={colors.textSecondary} />
          </Pressable>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: colors.backgroundAlt,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  section: {
    marginTop: 32,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
    marginBottom: 8,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  dangerIconContainer: {
    backgroundColor: '#FF3B30',
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
  },
  settingSubtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 2,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dangerItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 16,
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
    marginBottom: 8,
  },
  dangerText: {
    color: '#FF3B30',
  },
});
