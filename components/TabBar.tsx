
import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { colors } from '../styles/commonStyles';
import { IconSymbol } from './IconSymbol';

interface TabBarProps {
  activeTab: string;
  onTabPress: (tab: string) => void;
}

export default function TabBar({ activeTab, onTabPress }: TabBarProps) {
  const tabs = [
    { id: 'feed', icon: 'house.fill', label: 'Feed' },
    { id: 'upload', icon: 'plus', label: 'Upload' },
    { id: 'messages', icon: 'message', label: 'Messages' },
    { id: 'profile', icon: 'person.crop.circle.fill', label: 'Profile' },
  ];

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const isUpload = tab.id === 'upload';
        
        return (
          <Pressable
            key={tab.id}
            style={[
              styles.tab,
              isUpload && styles.uploadTab,
              isActive && !isUpload && styles.activeTab,
            ]}
            onPress={() => onTabPress(tab.id)}
          >
            {isUpload ? (
              <View style={styles.uploadButton}>
                <IconSymbol
                  name={tab.icon as any}
                  size={24}
                  color={colors.backgroundAlt}
                />
              </View>
            ) : (
              <IconSymbol
                name={tab.icon as any}
                size={tab.id === 'profile' ? 28 : 24}
                color={isActive ? colors.primary : colors.text}
              />
            )}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: colors.backgroundAlt,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingBottom: 20,
    paddingTop: 12,
    paddingHorizontal: 8,
    boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.1)',
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
    borderRadius: 12,
  },
  activeTab: {
    backgroundColor: colors.background,
  },
  uploadTab: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
  },
});
