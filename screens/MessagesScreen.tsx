
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  Pressable,
  TextInput,
  Image 
} from 'react-native';
import { colors, commonStyles } from '../styles/commonStyles';
import { IconSymbol } from '../components/IconSymbol';
import { mockUsers } from '../data/mockData';

interface MockConversation {
  id: string;
  user: typeof mockUsers[0];
  lastMessage: string;
  timestamp: string;
  unread: boolean;
}

export default function MessagesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [messageText, setMessageText] = useState('');

  const mockConversations: MockConversation[] = [
    {
      id: '1',
      user: mockUsers[0],
      lastMessage: 'Love your latest sketch! The shading is amazing.',
      timestamp: '2m ago',
      unread: true,
    },
    {
      id: '2',
      user: mockUsers[1],
      lastMessage: 'Thanks for the feedback on my portrait!',
      timestamp: '1h ago',
      unread: false,
    },
    {
      id: '3',
      user: mockUsers[2],
      lastMessage: 'Would love to collaborate on a project',
      timestamp: '3h ago',
      unread: true,
    },
  ];

  const mockMessages = [
    {
      id: '1',
      text: 'Hey! I saw your latest sketch and it&apos;s incredible!',
      sender: 'other',
      timestamp: '10:30 AM',
    },
    {
      id: '2',
      text: 'Thank you so much! I&apos;ve been working on my shading technique.',
      sender: 'me',
      timestamp: '10:32 AM',
    },
    {
      id: '3',
      text: 'It really shows! The depth you achieved is amazing.',
      sender: 'other',
      timestamp: '10:33 AM',
    },
    {
      id: '4',
      text: 'Would you be interested in doing a collaboration?',
      sender: 'other',
      timestamp: '10:35 AM',
    },
  ];

  const filteredConversations = mockConversations.filter(conv =>
    conv.user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const sendMessage = () => {
    if (messageText.trim()) {
      console.log('Sending message:', messageText);
      setMessageText('');
    }
  };

  if (selectedConversation) {
    const conversation = mockConversations.find(c => c.id === selectedConversation);
    
    return (
      <View style={styles.container}>
        {/* Chat header */}
        <View style={styles.chatHeader}>
          <Pressable 
            style={styles.backButton}
            onPress={() => setSelectedConversation(null)}
          >
            <IconSymbol name="chevron.left" size={24} color={colors.text} />
          </Pressable>
          <Image 
            source={{ uri: conversation?.user.profileImage }} 
            style={styles.chatProfileImage}
          />
          <View style={styles.chatUserInfo}>
            <Text style={styles.chatUserName}>{conversation?.user.name}</Text>
            <Text style={styles.chatUserStatus}>Online</Text>
          </View>
        </View>

        {/* Messages */}
        <ScrollView style={styles.messagesContainer}>
          {mockMessages.map((message) => (
            <View
              key={message.id}
              style={[
                styles.messageItem,
                message.sender === 'me' ? styles.myMessage : styles.otherMessage
              ]}
            >
              <Text style={[
                styles.messageText,
                message.sender === 'me' ? styles.myMessageText : styles.otherMessageText
              ]}>
                {message.text}
              </Text>
              <Text style={[
                styles.messageTime,
                message.sender === 'me' ? styles.myMessageTime : styles.otherMessageTime
              ]}>
                {message.timestamp}
              </Text>
            </View>
          ))}
        </ScrollView>

        {/* Message input */}
        <View style={styles.messageInputContainer}>
          <TextInput
            style={styles.messageInput}
            value={messageText}
            onChangeText={setMessageText}
            placeholder="Type a message..."
            placeholderTextColor={colors.textSecondary}
            multiline
          />
          <Pressable style={styles.sendButton} onPress={sendMessage}>
            <IconSymbol name="paperplane.fill" size={20} color={colors.backgroundAlt} />
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={commonStyles.title}>Messages</Text>
        <Pressable style={styles.newMessageButton}>
          <IconSymbol name="square.and.pencil" size={24} color={colors.text} />
        </Pressable>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <IconSymbol name="magnifyingglass" size={20} color={colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search conversations..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
      </View>

      {/* Conversations list */}
      <ScrollView style={styles.conversationsList}>
        {filteredConversations.length === 0 ? (
          <View style={styles.emptyState}>
            <IconSymbol name="message" size={48} color={colors.textSecondary} />
            <Text style={styles.emptyText}>No conversations</Text>
            <Text style={styles.emptySubtext}>
              Start chatting with other artists!
            </Text>
          </View>
        ) : (
          filteredConversations.map((conversation) => (
            <Pressable
              key={conversation.id}
              style={styles.conversationItem}
              onPress={() => setSelectedConversation(conversation.id)}
            >
              <Image 
                source={{ uri: conversation.user.profileImage }} 
                style={styles.conversationImage}
              />
              <View style={styles.conversationContent}>
                <View style={styles.conversationHeader}>
                  <Text style={styles.conversationName}>
                    {conversation.user.name}
                  </Text>
                  <Text style={styles.conversationTime}>
                    {conversation.timestamp}
                  </Text>
                </View>
                <Text 
                  style={[
                    styles.conversationMessage,
                    conversation.unread && styles.unreadMessage
                  ]}
                  numberOfLines={1}
                >
                  {conversation.lastMessage}
                </Text>
              </View>
              {conversation.unread && <View style={styles.unreadDot} />}
            </Pressable>
          ))
        )}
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
  newMessageButton: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundAlt,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginHorizontal: 20,
    marginVertical: 16,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: {
    flex: 1,
    marginLeft: 12,
    fontSize: 16,
    color: colors.text,
  },
  conversationsList: {
    flex: 1,
  },
  conversationItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    backgroundColor: colors.backgroundAlt,
  },
  conversationImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: colors.grey,
  },
  conversationContent: {
    flex: 1,
    marginLeft: 16,
  },
  conversationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  conversationName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  conversationTime: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  conversationMessage: {
    fontSize: 14,
    color: colors.textSecondary,
    lineHeight: 18,
  },
  unreadMessage: {
    fontWeight: '500',
    color: colors.text,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginLeft: 12,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
    paddingHorizontal: 40,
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
  // Chat screen styles
  chatHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 60,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: colors.backgroundAlt,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    padding: 8,
    marginRight: 8,
  },
  chatProfileImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.grey,
  },
  chatUserInfo: {
    marginLeft: 12,
    flex: 1,
  },
  chatUserName: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  chatUserStatus: {
    fontSize: 12,
    color: colors.secondary,
    marginTop: 2,
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  messageItem: {
    marginBottom: 16,
    maxWidth: '80%',
  },
  myMessage: {
    alignSelf: 'flex-end',
  },
  otherMessage: {
    alignSelf: 'flex-start',
  },
  messageText: {
    fontSize: 16,
    lineHeight: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 18,
  },
  myMessageText: {
    backgroundColor: colors.primary,
    color: colors.backgroundAlt,
  },
  otherMessageText: {
    backgroundColor: colors.backgroundAlt,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  messageTime: {
    fontSize: 11,
    marginTop: 4,
    paddingHorizontal: 4,
  },
  myMessageTime: {
    color: colors.textSecondary,
    textAlign: 'right',
  },
  otherMessageTime: {
    color: colors.textSecondary,
    textAlign: 'left',
  },
  messageInputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: colors.backgroundAlt,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  messageInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.background,
    maxHeight: 100,
  },
  sendButton: {
    backgroundColor: colors.primary,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 12,
  },
});
