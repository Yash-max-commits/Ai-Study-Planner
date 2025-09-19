import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Animated,
  Alert,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useNavigation } from '@react-navigation/native';
import config from '../../Config'; // Import the config file
import Markdown from 'react-native-markdown-display';

const { width, height } = Dimensions.get('window');

// Enhanced Icons with gradients and animations
const CreateImageIcon = () => (
  <View style={[styles.iconContainer, styles.imageIconBg]}>
    <Text style={styles.iconText}>🎨</Text>
  </View>
);

const SummarizeIcon = () => (
  <View style={[styles.iconContainer, styles.summarizeIconBg]}>
    <Text style={styles.iconText}>📝</Text>
  </View>
);

const PlanIcon = () => (
  <View style={[styles.iconContainer, styles.planIconBg]}>
    <Text style={styles.iconText}>🚀</Text>
  </View>
);

const SendIcon = ({ color = '#9CA3AF' }) => (
  <View style={[styles.sendIconContainer, { backgroundColor: color !== '#9CA3AF' ? '#007AFF' : '#E5E7EB' }]}>
    <Text style={[styles.sendIcon, { color: color !== '#9CA3AF' ? '#FFFFFF' : color }]}>↗</Text>
  </View>
);

const UploadIcon = () => (
  <View style={styles.photoIconContainer}>
    <Text style={styles.photoIcon}>📤</Text>
  </View>
);

const TypingIndicator = () => {
  const dot1 = useRef(new Animated.Value(0.3)).current;
  const dot2 = useRef(new Animated.Value(0.3)).current;
  const dot3 = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const animate = (dot, delay) => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(dot, {
            toValue: 1,
            duration: 600,
            delay,
            useNativeDriver: false,
          }),
          Animated.timing(dot, {
            toValue: 0.3,
            duration: 600,
            useNativeDriver: false,
          }),
        ])
      ).start();
    };

    animate(dot1, 0);
    animate(dot2, 200);
    animate(dot3, 400);
  }, []);

  return (
    <View style={styles.typingContainer}>
      <View style={styles.typingBubble}>
        <View style={styles.typingDots}>
          <Animated.View style={[styles.typingDot, { opacity: dot1 }]} />
          <Animated.View style={[styles.typingDot, { opacity: dot2 }]} />
          <Animated.View style={[styles.typingDot, { opacity: dot3 }]} />
        </View>
      </View>
    </View>
  );
};

const ChatScreen = () => {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [showWelcome, setShowWelcome] = useState(true);
  const [isTyping, setIsTyping] = useState(false);
  const scrollViewRef = useRef(null);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const slideAnim = useRef(new Animated.Value(0)).current;
  const navigation = useNavigation();

  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      setMessages([]);
      setInputText('');
      setShowWelcome(true);
      setIsTyping(false);
      fadeAnim.setValue(1);
      slideAnim.setValue(0);
    });

    return unsubscribe;
  }, [navigation, fadeAnim, slideAnim]);

  const optionCards = [
    {
      id: 1,
      title: 'Create Image',
      subtitle: 'Generate stunning visuals',
      icon: CreateImageIcon,
      text: 'Create image',
      action: 'create_image',
      gradient: ['#667eea', '#764ba2'],
    },
    {
      id: 2,
      title: 'Summarize Text',
      subtitle: 'Quick content overview',
      icon: SummarizeIcon,
      text: 'Summarize text',
      action: 'summarize_text',
      gradient: ['#f093fb', '#f5576c'],
    },
    {
      id: 3,
      title: 'Make a Plan',
      subtitle: 'Organize your ideas',
      icon: PlanIcon,
      text: 'Make a plan',
      action: 'make_a_plan',
      gradient: ['#4facfe', '#00f2fe'],
    },
    {
      id: 4,
      title: 'Explore More',
      subtitle: 'Discover possibilities',
      icon: null,
      text: 'More',
      action: 'general',
      gradient: ['#a8edea', '#fed6e3'],
    },
  ];

  const selectOption = (optionText, action) => {
    if (optionText === 'More') {
      Alert.alert(
        '🌟 More Options',
        'Advanced features coming soon!\n\n• Voice chat\n• File analysis\n• Code generation\n• And much more!',
        [{ text: 'Got it!', style: 'default' }]
      );
      return;
    }

    if (showWelcome) {
      startChat();
    }
    setInputText(optionText);
  };

  const startChat = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: -50,
        duration: 400,
        useNativeDriver: true,
      }),
    ]).start(() => {
      setShowWelcome(false);
    });
  };

  const sendMessage = async () => {
    if (!inputText.trim() || isTyping) return;

    if (showWelcome) {
      startChat();
      await new Promise((resolve) => setTimeout(resolve, 400));
    }

    const userMessage = {
      id: Date.now(),
      text: inputText.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    const currentText = inputText.trim();
    setInputText('');
    setIsTyping(true);

    try {
      const response = await fetch(`${config.API_URL}/api/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: currentText }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      const aiResponse = data.response || 'Sorry, I received an empty response from the server.';

      const aiMessage = {
        id: Date.now() + 1,
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error fetching AI response:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: `Sorry, something went wrong: ${error.message}. Please try again.`,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (status !== 'granted') {
        Alert.alert(
          '📤 Upload Access',
          'I need permission to access your photo library to help you with image-related tasks.',
          [
            { text: 'Not Now', style: 'cancel' },
            { text: 'Grant Access', onPress: () => ImagePicker.requestMediaLibraryPermissionsAsync() },
          ]
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        console.log('Image selected:', result.assets[0].uri);
        Alert.alert(
          '📤 Image Selected',
          'Great! Image upload functionality will be implemented here. I can help analyze, edit, or describe your images.',
          [{ text: 'Awesome!', style: 'default' }]
        );
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('❌ Error', 'Something went wrong while selecting the image. Please try again.');
    }
  };

  useEffect(() => {
    if (scrollViewRef.current && !showWelcome) {
      scrollViewRef.current.scrollToEnd({ animated: true });
    }
  }, [messages, isTyping]);

  return (
    <View style={styles.container}>
      {/* Background Gradient */}
      <View style={styles.backgroundGradient}>
        <View style={[styles.gradientOrb, styles.gradientOrb1]} />
        <View style={[styles.gradientOrb, styles.gradientOrb2]} />
        <View style={[styles.gradientOrb, styles.gradientOrb3]} />
      </View>

      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView
          style={styles.keyboardView}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          {/* Enhanced Welcome Screen */}
          {showWelcome && (
            <Animated.View
              style={[
                styles.welcomeContainer,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              <View style={styles.welcomeContent}>
                <View style={styles.titleContainer}>
                  <Text style={styles.welcomeTitle}>What can I help with?</Text>
                  <Text style={styles.welcomeSubtitle}>
                    Choose an option below or ask me anything
                  </Text>
                </View>

                <View style={styles.optionsContainer}>
                  {optionCards.map((option) => (
                    <Animated.View
                      key={option.id}
                      style={[
                        styles.optionCardWrapper,
                        {
                          transform: [
                            {
                              scale: new Animated.Value(1).interpolate({
                                inputRange: [0, 1],
                                outputRange: [0.8, 1],
                              }),
                            },
                          ],
                        },
                      ]}
                    >
                      <TouchableOpacity
                        style={[styles.optionCard, option.title === 'Explore More' && styles.moreCard]}
                        onPress={() => selectOption(option.text, option.action)}
                        activeOpacity={0.9}
                      >
                        <View style={[styles.optionCardInner, { backgroundColor: `${option.gradient[0]}15` }]}>
                          <View style={styles.optionHeader}>
                            {option.icon && <option.icon />}
                            <View style={styles.optionTextContainer}>
                              <Text style={styles.optionTitle}>{option.title}</Text>
                              <Text style={styles.optionSubtitle}>{option.subtitle}</Text>
                            </View>
                          </View>
                          <View style={[styles.optionAccent, { backgroundColor: option.gradient[0] }]} />
                        </View>
                      </TouchableOpacity>
                    </Animated.View>
                  ))}
                </View>
              </View>
            </Animated.View>
          )}

          {/* Enhanced Chat Interface */}
          {!showWelcome && (
            <ScrollView
              ref={scrollViewRef}
              style={styles.chatContainer}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.chatContent}
              keyboardShouldPersistTaps="handled"
            >
              {messages.map((message) => (
                <View key={message.id} style={styles.messageContainer}>
                  {message.sender === 'user' ? (
                    <View style={styles.userMessageContainer}>
                      <View style={styles.userMessageBubble}>
                        <Text style={styles.userMessageText}>{message.text}</Text>
                      </View>
                    </View>
                  ) : (
                    <View style={styles.aiMessageContainer}>
                      <Markdown style={markdownStyles}>{message.text}</Markdown>
                    </View>
                  )}
                </View>
              ))}

              {isTyping && <TypingIndicator />}
            </ScrollView>
          )}

          {/* Enhanced Input Area */}
          <View style={styles.inputContainer}>
            <View style={styles.inputWrapper}>
              <TouchableOpacity
                style={styles.photoButton}
                onPress={pickImage}
                activeOpacity={0.8}
              >
                <UploadIcon />
              </TouchableOpacity>

              <TextInput
                style={styles.textInput}
                placeholder="Ask me anything..."
                placeholderTextColor="#9CA3AF"
                value={inputText}
                onChangeText={setInputText}
                multiline
                maxLength={1000}
                autoFocus={!showWelcome}
              />

              <TouchableOpacity
                style={styles.sendButton}
                onPress={sendMessage}
                disabled={!inputText.trim() || isTyping}
                activeOpacity={0.8}
              >
                <SendIcon color={inputText.trim() ? '#007AFF' : '#9CA3AF'} />
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
};

const markdownStyles = StyleSheet.create({
  body: {
    fontSize: 16,
    color: '#111827',
    lineHeight: 24,
  },
  heading1: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginVertical: 8,
  },
  heading2: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
    marginVertical: 6,
  },
  paragraph: {
    marginBottom: 8,
  },
  listItem: {
    marginBottom: 4,
  },
  codeBlock: {
    backgroundColor: '#F3F4F6',
    padding: 12,
    borderRadius: 4,
    marginBottom: 8,
  },
  codeInline: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 4,
    paddingVertical: 2,
    borderRadius: 4,
  },
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  backgroundGradient: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  gradientOrb: {
    position: 'absolute',
    borderRadius: 200,
    opacity: 0.1,
  },
  gradientOrb1: {
    width: 300,
    height: 300,
    backgroundColor: '#667eea',
    top: -100,
    right: -100,
  },
  gradientOrb2: {
    width: 200,
    height: 200,
    backgroundColor: '#f093fb',
    bottom: 100,
    left: -50,
  },
  gradientOrb3: {
    width: 150,
    height: 150,
    backgroundColor: '#4facfe',
    top: '40%',
    right: -30,
  },
  safeArea: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  welcomeContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  welcomeContent: {
    width: '100%',
    maxWidth: 400,
  },
  titleContainer: {
    alignItems: 'center',
    marginBottom: 48,
  },
  welcomeTitle: {
    fontSize: 36,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 8,
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    opacity: 0.8,
  },
  optionsContainer: {
    gap: 16,
  },
  optionCardWrapper: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  optionCard: {
    borderRadius: 20,
    overflow: 'hidden',
  },
  optionCardInner: {
    padding: 20,
    position: 'relative',
  },
  optionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  optionSubtitle: {
    fontSize: 14,
    color: '#6B7280',
  },
  optionAccent: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: 4,
  },
  moreCard: {
    backgroundColor: 'rgba(168, 237, 234, 0.1)',
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  imageIconBg: {
    backgroundColor: '#667eea',
  },
  summarizeIconBg: {
    backgroundColor: '#f093fb',
  },
  planIconBg: {
    backgroundColor: '#4facfe',
  },
  iconText: {
    fontSize: 20,
  },
  chatContainer: {
    flex: 1,
    paddingTop: 50,
  },
  chatContent: {
    paddingHorizontal: 12,
    paddingBottom: 60,
    paddingTop: 10,
  },
  messageContainer: {
    marginBottom: 12,
  },
  userMessageContainer: {
    alignItems: 'flex-end',
  },
  userMessageBubble: {
    backgroundColor: '#007AFF',
    borderRadius: 20,
    borderBottomRightRadius: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    maxWidth: width * 0.75,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  userMessageText: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 24,
  },
  aiMessageContainer: {
    alignItems: 'flex-start',
  },
  typingContainer: {
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  typingBubble: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  typingDots: {
    flexDirection: 'row',
    gap: 6,
  },
  typingDot: {
    width: 8,
    height: 8,
    backgroundColor: '#6B7280',
    borderRadius: 4,
  },
  inputContainer: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(229, 231, 235, 0.5)',
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    backgroundColor: '#F9FAFB',
    borderRadius: 25,
    paddingHorizontal: 8,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.5)',
  },
  photoButton: {
    padding: 8,
  },
  photoIconContainer: {
    width: 36,
    height: 36,
    backgroundColor: 'rgba(107, 114, 128, 0.1)',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoIcon: {
    fontSize: 18,
    color: '#6B7280',
  },
  textInput: {
    flex: 1,
    fontSize: 16,
    color: '#111827',
    paddingHorizontal: 12,
    paddingVertical: 12,
    maxHeight: 120,
    minHeight: 40,
  },
  sendButton: {
    padding: 4,
  },
  sendIconContainer: {
    width: 37,
    height: 37,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  sendIcon: {
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ChatScreen;