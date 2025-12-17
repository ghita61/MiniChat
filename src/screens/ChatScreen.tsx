import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  StyleSheet,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { Message } from '../types';

const ChatScreen = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const inputRef = useRef<TextInput>(null);

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: Date.now()
    };

    const botMessage: Message = {
      id: (Date.now() + 1).toString(),
      text: 'Bonjour !!',
      sender: 'bot',
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMessage, botMessage]);
    setInputText('');

      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      inputRef.current?.focus();
    }, 300); // required for Android

    return () => clearTimeout(timeout);
  }, []);

  const renderItem = ({ item }: { item: Message }) => {
    const isBot = item.sender === 'bot';

    return (
      <View
        style={[
          styles.messageRow,
          isBot ? styles.botRow : styles.userRow
        ]}
      >
        {isBot && (
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>🤖</Text>
          </View>
        )}

        <View
          style={[
            styles.messageBubble,
            isBot ? styles.botBubble : styles.userBubble
          ]}
        >
          <Text style={styles.messageText}>{item.text}</Text>
        </View>
      </View>
    );
  };


  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 80 : 0}
    >
      <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerAvatar}>
          <Text style={styles.headerAvatarText}>🤖</Text>
        </View>
        <Text style={styles.headerTitle}>Bot</Text>
      </View>
        <FlatList
          data={messages}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.list}
          keyboardShouldPersistTaps="handled"
        />

        <View style={styles.inputContainer}>
          <TextInput
            ref={inputRef}
            style={styles.input}
            placeholder="Écrivez un message..."
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={handleSend}
            blurOnSubmit={false}
            returnKeyType="send"
          />
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};

export default ChatScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5'
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderColor: '#DDD',
    backgroundColor: '#FFF'
  },
  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'gray',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  },
  headerAvatarText: {
    color: '#FFF',
    fontSize: 18
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600'
  },
  list: {
    padding: 10,
    paddingBottom: 10,
    flexGrow: 1,
    justifyContent: 'flex-end'
  },
  messageBubble: {
    maxWidth: '70%',
    padding: 10,
    borderRadius: 12,
    marginVertical: 5
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#007AFF'
  },
  botBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5E5EA'
  },
  messageText: {
    color: '#000'
  },
  inputContainer: {
    borderTopWidth: 1,
    borderColor: '#DDD',
    backgroundColor: '#FFF',
    paddingHorizontal: 8,
    paddingVertical: 6
  },
  input: {
    height: 44,
    paddingHorizontal: 12,
    borderRadius: 20,
    backgroundColor: '#EFEFEF'
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginVertical: 4
  },
  botRow: {
    alignSelf: 'flex-start'
  },
  userRow: {
    alignSelf: 'flex-end'
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'gray',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 6
  },
  avatarText: {
    color: '#FFF',
    fontSize: 16
  }

});
