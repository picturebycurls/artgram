
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  Image,
  Pressable,
  Dimensions 
} from 'react-native';
import { colors, commonStyles } from '../styles/commonStyles';
import { User, Sketch } from '../types';
import { IconSymbol } from '../components/IconSymbol';
import SettingsScreen from './SettingsScreen';

interface ProfileScreenProps {
  user: User;
  sketches: Sketch[];
}

const { width } = Dimensions.get('window');
const imageSize = (width - 60) / 3;

export default function ProfileScreen({ user, sketches }: ProfileScreenProps) {
  const [showSettings, setShowSettings] = useState(false);

  const stats = {
    sketches: sketches.length,
    likes: sketches.reduce((total, sketch) => total + sketch.likes, 0),
    following: 42,
    followers: 128,
  };

  if (showSettings) {
    return <SettingsScreen onBack={() => setShowSettings(false)} />;
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={commonStyles.title}>Profile</Text>
        <Pressable 
          style={styles.settingsButton}
          onPress={() => setShowSettings(true)}
        >
          <IconSymbol name="gear" size={24} color={colors.text} />
        </Pressable>
      </View>

      <ScrollView 
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile info */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            <Image 
              source={{ uri: user.profileImage || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&h=200&fit=crop&crop=face' }} 
              style={styles.profileImage}
            />
            <Pressable style={styles.editImageButton}>
              <IconSymbol name="camera.fill" size={16} color={colors.backgroundAlt} />
            </Pressable>
          </View>
          
          <Text style={styles.userName}>{user.name}</Text>
          {user.bio && (
            <Text style={styles.userBio}>{user.bio}</Text>
          )}
          
          {/* Stats */}
          <View style={styles.statsContainer}>
            <Pressable style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.sketches}</Text>
              <Text style={styles.statLabel}>Sketches</Text>
            </Pressable>
            <Pressable style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.likes}</Text>
              <Text style={styles.statLabel}>Likes</Text>
            </Pressable>
            <Pressable style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.followers}</Text>
              <Text style={styles.statLabel}>Followers</Text>
            </Pressable>
            <Pressable style={styles.statItem}>
              <Text style={styles.statNumber}>{stats.following}</Text>
              <Text style={styles.statLabel}>Following</Text>
            </Pressable>
          </View>

          {/* Action buttons */}
          <View style={styles.actionButtons}>
            <Pressable 
              style={styles.editButton}
              onPress={() => console.log('Edit profile pressed')}
            >
              <IconSymbol name="pencil" size={16} color={colors.backgroundAlt} />
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </Pressable>
            <Pressable 
              style={styles.shareButton}
              onPress={() => console.log('Share profile pressed')}
            >
              <IconSymbol name="square.and.arrow.up" size={20} color={colors.primary} />
            </Pressable>
            <Pressable 
              style={styles.moreButton}
              onPress={() => console.log('More options pressed')}
            >
              <IconSymbol name="slider.horizontal.3" size={20} color={colors.primary} />
            </Pressable>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.quickActions}>
          <Pressable style={styles.quickAction}>
            <IconSymbol name="bookmark.fill" size={20} color={colors.primary} />
            <Text style={styles.quickActionText}>Saved</Text>
          </Pressable>
          <Pressable style={styles.quickAction}>
            <IconSymbol name="clock.fill" size={20} color={colors.primary} />
            <Text style={styles.quickActionText}>Recent</Text>
          </Pressable>
          <Pressable style={styles.quickAction}>
            <IconSymbol name="star.fill" size={20} color={colors.primary} />
            <Text style={styles.quickActionText}>Featured</Text>
          </Pressable>
          <Pressable style={styles.quickAction}>
            <IconSymbol name="folder.fill" size={20} color={colors.primary} />
            <Text style={styles.quickActionText}>Collections</Text>
          </Pressable>
        </View>

        {/* Sketches grid */}
        <View style={styles.sketchesSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Sketches</Text>
            <View style={styles.viewOptions}>
              <Pressable style={styles.viewOption}>
                <IconSymbol name="square.grid.3x3" size={20} color={colors.primary} />
              </Pressable>
              <Pressable style={styles.viewOption}>
                <IconSymbol name="line.3.horizontal.decrease" size={20} color={colors.textSecondary} />
              </Pressable>
            </View>
          </View>
          
          {sketches.length === 0 ? (
            <View style={styles.emptyState}>
              <View style={styles.emptyIconContainer}>
                <IconSymbol name="photo.artframe" size={48} color={colors.textSecondary} />
              </View>
              <Text style={styles.emptyText}>No sketches yet</Text>
              <Text style={styles.emptySubtext}>
                Share your first artwork to get started!
              </Text>
              <Pressable style={styles.createButton}>
                <IconSymbol name="plus" size={16} color={colors.backgroundAlt} />
                <Text style={styles.createButtonText}>Create Sketch</Text>
              </Pressable>
            </View>
          ) : (
            <View style={styles.sketchesGrid}>
              {sketches.map((sketch) => (
                <Pressable key={sketch.id} style={styles.sketchItem}>
                  <Image 
                    source={{ uri: sketch.imageUri }} 
                    style={styles.sketchImage}
                  />
                  <View style={styles.sketchOverlay}>
                    <View style={styles.sketchStats}>
                      <IconSymbol name="heart.fill" size={12} color={colors.backgroundAlt} />
                      <Text style={styles.sketchLikes}>{sketch.likes}</Text>
                    </View>
                    <View style={styles.sketchCategory}>
                      <Text style={styles.sketchCategoryText}>
                        {sketch.category.charAt(0).toUpperCase() + sketch.category.slice(1)}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              ))}
            </View>
          )}
        </View>

        {/* Achievement Section */}
        <View style={styles.achievementsSection}>
          <Text style={styles.sectionTitle}>Achievements</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.achievementsList}>
              <View style={styles.achievement}>
                <IconSymbol name="star.fill" size={24} color="#FFD700" />
                <Text style={styles.achievementTitle}>First Sketch</Text>
                <Text style={styles.achievementDesc}>Posted your first artwork</Text>
              </View>
              <View style={styles.achievement}>
                <IconSymbol name="heart.fill" size={24} color="#FF6B6B" />
                <Text style={styles.achievementTitle}>Popular Artist</Text>
                <Text style={styles.achievementDesc}>Received 100+ likes</Text>
              </View>
              <View style={styles.achievement}>
                <IconSymbol name="person.2.fill" size={24} color="#4ECDC4" />
                <Text style={styles.achievementTitle}>Community Member</Text>
                <Text style={styles.achievementDesc}>Joined 30 days ago</Text>
              </View>
            </View>
          </ScrollView>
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
  settingsButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  profileSection: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 20,
    backgroundColor: colors.backgroundAlt,
  },
  profileImageContainer: {
    position: 'relative',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.grey,
  },
  editImageButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.backgroundAlt,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.text,
    marginTop: 16,
  },
  userBio: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 22,
  },
  statsContainer: {
    flexDirection: 'row',
    marginTop: 24,
    paddingHorizontal: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
  statLabel: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    marginTop: 24,
    gap: 12,
  },
  editButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    gap: 8,
  },
  editButtonText: {
    color: colors.backgroundAlt,
    fontSize: 16,
    fontWeight: '600',
  },
  shareButton: {
    backgroundColor: colors.background,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  moreButton: {
    backgroundColor: colors.background,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 12,
  },
  quickAction: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 16,
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
    gap: 8,
  },
  quickActionText: {
    fontSize: 12,
    fontWeight: '500',
    color: colors.text,
  },
  sketchesSection: {
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
  },
  viewOptions: {
    flexDirection: 'row',
    gap: 8,
  },
  viewOption: {
    padding: 8,
    borderRadius: 6,
    backgroundColor: colors.backgroundAlt,
  },
  sketchesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  sketchItem: {
    width: imageSize,
    height: imageSize,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  sketchImage: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.grey,
  },
  sketchOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sketchStats: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  sketchLikes: {
    color: colors.backgroundAlt,
    fontSize: 12,
    fontWeight: '500',
    marginLeft: 4,
  },
  sketchCategory: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  sketchCategoryText: {
    color: colors.backgroundAlt,
    fontSize: 10,
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: colors.backgroundAlt,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginTop: 16,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: colors.textSecondary,
    marginTop: 8,
    textAlign: 'center',
    lineHeight: 20,
  },
  createButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 20,
    gap: 8,
  },
  createButtonText: {
    color: colors.backgroundAlt,
    fontSize: 16,
    fontWeight: '600',
  },
  achievementsSection: {
    paddingHorizontal: 20,
    paddingTop: 32,
  },
  achievementsList: {
    flexDirection: 'row',
    gap: 16,
    paddingRight: 20,
  },
  achievement: {
    width: 120,
    alignItems: 'center',
    backgroundColor: colors.backgroundAlt,
    padding: 16,
    borderRadius: 12,
  },
  achievementTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text,
    marginTop: 8,
    textAlign: 'center',
  },
  achievementDesc: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
    lineHeight: 16,
  },
});
