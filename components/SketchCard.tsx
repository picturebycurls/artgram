
import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { Sketch } from '../types';
import { colors, commonStyles } from '../styles/commonStyles';
import { IconSymbol } from './IconSymbol';

interface SketchCardProps {
  sketch: Sketch;
  onLike: (sketchId: string) => void;
  onUserPress: (userId: string) => void;
}

export default function SketchCard({ sketch, onLike, onUserPress }: SketchCardProps) {
  return (
    <View style={[commonStyles.feedCard, styles.container]}>
      {/* Header with user info */}
      <Pressable 
        style={styles.header}
        onPress={() => onUserPress(sketch.userId)}
      >
        <Image 
          source={{ uri: sketch.user.profileImage }} 
          style={commonStyles.profileImage}
        />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{sketch.user.name}</Text>
          <Text style={styles.timeAgo}>
            {sketch.createdAt.toLocaleDateString()}
          </Text>
        </View>
      </Pressable>

      {/* Sketch image */}
      <Image 
        source={{ uri: sketch.imageUri }} 
        style={commonStyles.sketchImage}
        resizeMode="cover"
      />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>{sketch.title}</Text>
        {sketch.description && (
          <Text style={styles.description}>{sketch.description}</Text>
        )}
        
        {/* Tags */}
        <View style={styles.tagsContainer}>
          {sketch.tags.map((tag, index) => (
            <View key={index} style={commonStyles.tag}>
              <Text style={commonStyles.tagText}>#{tag}</Text>
            </View>
          ))}
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <Pressable 
            style={styles.likeButton}
            onPress={() => onLike(sketch.id)}
          >
            <IconSymbol 
              name={sketch.isLiked ? "heart.fill" : "heart"} 
              size={20} 
              color={sketch.isLiked ? colors.error : colors.textSecondary}
            />
            <Text style={[styles.likeText, sketch.isLiked && styles.likedText]}>
              {sketch.likes}
            </Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  userInfo: {
    marginLeft: 12,
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  timeAgo: {
    fontSize: 12,
    color: colors.textSecondary,
    marginTop: 2,
  },
  content: {
    padding: 16,
    paddingTop: 0,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 16,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  likeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: colors.background,
  },
  likeText: {
    marginLeft: 6,
    fontSize: 14,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  likedText: {
    color: colors.error,
  },
});
