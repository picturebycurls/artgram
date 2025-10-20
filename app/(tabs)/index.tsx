
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { colors } from '../../styles/commonStyles';
import TabBar from '../../components/TabBar';
import FeedScreen from '../../screens/FeedScreen';
import ProfileScreen from '../../screens/ProfileScreen';
import MessagesScreen from '../../screens/MessagesScreen';
import UploadModal from '../../components/UploadModal';
import { mockSketches, currentUser } from '../../data/mockData';
import { Sketch } from '../../types';
import { useStorage } from '../../hooks/useStorage';
import uuid from 'react-native-uuid';

export default function MainApp() {
  const [activeTab, setActiveTab] = useState('feed');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [sketches, setSketches, sketchesLoading] = useStorage<Sketch[]>('sketches', mockSketches);

  const handleTabPress = (tab: string) => {
    if (tab === 'upload') {
      setShowUploadModal(true);
    } else {
      setActiveTab(tab);
    }
  };

  const handleLike = (sketchId: string) => {
    setSketches(sketches.map(sketch => 
      sketch.id === sketchId 
        ? { 
            ...sketch, 
            isLiked: !sketch.isLiked,
            likes: sketch.isLiked ? sketch.likes - 1 : sketch.likes + 1
          }
        : sketch
    ));
  };

  const handleUpload = (data: {
    imageUri: string;
    title: string;
    description: string;
    tags: string[];
    category: 'sketch' | 'painting' | 'digital' | 'mixed';
  }) => {
    const newSketch: Sketch = {
      id: uuid.v4() as string,
      userId: currentUser.id,
      user: currentUser,
      imageUri: data.imageUri,
      title: data.title,
      description: data.description,
      tags: data.tags,
      category: data.category,
      likes: 0,
      isLiked: false,
      createdAt: new Date(),
    };

    setSketches([newSketch, ...sketches]);
    setActiveTab('feed');
  };

  const handleUserPress = (userId: string) => {
    console.log('User pressed:', userId);
    // Navigate to user profile
  };

  const renderActiveScreen = () => {
    switch (activeTab) {
      case 'feed':
        return (
          <FeedScreen 
            sketches={sketches}
            onLike={handleLike}
            onUserPress={handleUserPress}
          />
        );
      case 'messages':
        return <MessagesScreen />;
      case 'profile':
        return (
          <ProfileScreen 
            user={currentUser}
            sketches={sketches.filter(s => s.userId === currentUser.id)}
          />
        );
      default:
        return (
          <FeedScreen 
            sketches={sketches}
            onLike={handleLike}
            onUserPress={handleUserPress}
          />
        );
    }
  };

  if (sketchesLoading) {
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      
      {renderActiveScreen()}
      
      <TabBar activeTab={activeTab} onTabPress={handleTabPress} />
      
      <UploadModal
        visible={showUploadModal}
        onClose={() => setShowUploadModal(false)}
        onUpload={handleUpload}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
