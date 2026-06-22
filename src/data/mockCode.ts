/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CodeFile {
  name: string;
  category: 'Pages' | 'Components' | 'Local Storage' | 'Backend API' | 'Database Schema';
  language: 'typescript' | 'javascript' | 'sql';
  description: string;
  code: string;
}

export const EXPO_MOCK_CODE: CodeFile[] = [
  {
    name: "app/Page001.tsx",
    category: "Pages",
    language: "typescript",
    description: "Splash & App Initializer. Manages loading sequences, retrieves the authentication token from local storage (AsyncStorage), and directs the user to Login or Home.",
    code: `import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, Image, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router'; // Expo SDK 54 built-in router
import * as SplashScreen from 'expo-splash-screen'; // Prevent app flicker
import { getItem } from '../utils/AsyncStorage';

// Keeps page splash visible until auth check is finished
SplashScreen.preventAutoHideAsync().catch(() => {});

export default function Page001() {
  const router = useRouter();
  const [loadingText, setLoadingText] = useState('Initializing Systems...');

  useEffect(() => {
    async function checkAuthentication() {
      try {
        setLoadingText('Verifying security parameters...');
        await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate brand presentation

        // Load authentication JWT token from local AsyncStorage
        const token = await getItem('userToken');
        
        // Hide splash screen once we are ready to render
        await SplashScreen.hideAsync();

        if (token) {
          setLoadingText('Access token resolved. Routing...');
          // Redirect to the dashboard/home screen
          router.replace('/Page003');
        } else {
          setLoadingText('No session found. Directing to Auth...');
          // Redirect to login / sign-up screen
          router.replace('/Page002');
        }
      } catch (error) {
        console.error('Splash Loader Failed:', error);
        await SplashScreen.hideAsync();
        router.replace('/Page002'); // Fallback to auth Page
      }
    }

    checkAuthentication();
  }, []);

  return (
    <View style={styles.container}>
      {/* Brand Launcher Icon */}
      <View style={styles.logoFrame}>
        <View style={styles.logoCircle}>
          <Text style={styles.brandSymbol}>⌬</Text>
        </View>
        <Text style={styles.appTitle}>FIRM LABS</Text>
        <Text style={styles.appSubtitle}>Expo SDK 54 Architecture</Text>
      </View>
      
      {/* Dynamic Loader Component */}
      <View style={styles.footerLoader}>
        <ActivityIndicator size="small" color="#3B82F6" style={styles.spinner} />
        <Text style={styles.loadingMessage}>{loadingText}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A', // Slate-900 (High contrast dark theme)
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 60,
  },
  logoFrame: {
    alignItems: 'center',
    marginTop: 150,
  },
  logoCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    borderWidth: 1.5,
    borderColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  brandSymbol: {
    fontSize: 48,
    color: '#3B82F6',
    fontWeight: '300',
  },
  appTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 4,
  },
  appSubtitle: {
    fontSize: 14,
    color: '#94A3B8',
    marginTop: 6,
    letterSpacing: 1,
  },
  footerLoader: {
    alignItems: 'center',
  },
  spinner: {
    marginBottom: 12,
  },
  loadingMessage: {
    color: '#64748B',
    fontSize: 12,
    letterSpacing: 0.5,
  },
});`
  },
  {
    name: "app/Page002.tsx",
    category: "Pages",
    language: "typescript",
    description: "Login / Register Authentication. Uses standard password fields, signs in, receives simulated JWT tokens, and writes user preferences to native AsyncStorage.",
    code: `import React, { useState } from 'react';
import { View, StyleSheet, Text, TextInput, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { setItem } from '../utils/AsyncStorage';
import Firm002 from '../components/Firm002'; // Auth Card Design

export default function Page002() {
  const router = useRouter();
  const [isRegister, setIsRegister] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form Fields
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nationality, setNationality] = useState('Thai');
  const [skills, setSkills] = useState('');

  const handleAuthAction = async () => {
    if (!email || !password || (isRegister && !displayName)) {
      Alert.alert('Incomplete Form', 'Please complete all required fields.');
      return;
    }

    setLoading(true);
    try {
      const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
      const payload = isRegister 
        ? { email, password, displayName, nationality, skills: skills.split(',').map(s => s.trim()) }
        : { email, password };

      // Secure Backend API Call via simulated HTTPS
      const response = await fetch('https://firm-labs-api.com' + endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Authentication error.');
      }

      // Save token, User role and key profiling parameters locally
      await setItem('userToken', data.token);
      await setItem('userRole', data.user.role);
      await setItem('userData', JSON.stringify(data.user));

      Alert.alert('Success', isRegister ? 'Account Created!' : 'Logged In Safely!');
      router.replace('/Page003'); // Navigate to index dashboard
    } catch (error: any) {
      Alert.alert('Auth Failure', error.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.brandBadge}>SECURE AUTH LAYER</Text>
        <Text style={styles.title}>{isRegister ? 'Create Account' : 'Welcome Back'}</Text>
        <Text style={styles.subtitle}>
          {isRegister ? 'Sign up to start planning & tracking activities' : 'Sign in to sync your schedule & games'}
        </Text>
      </View>

      {/* Styled Auth Box with inputs wrapping Firm002 specifications */}
      <Firm002 
        isRegister={isRegister}
        displayName={displayName}
        setDisplayName={setDisplayName}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        nationality={nationality}
        setNationality={setNationality}
        skills={skills}
        setSkills={setSkills}
        loading={loading}
        onSubmit={handleAuthAction}
      />

      {/* Auth Mode Toggle */}
      <TouchableOpacity 
        style={styles.toggleBtn} 
        onPress={() => setIsRegister(!isRegister)}
        disabled={loading}
      >
        <Text style={styles.toggleText}>
          {isRegister ? 'Already have an account? Login' : "Don't have an account? Sign Up"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 24,
    paddingTop: 80,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 32,
    alignItems: 'center',
  },
  brandBadge: {
    color: '#3B82F6',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 8,
    backgroundColor: 'rgba(5b, 130, 246, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 4,
    overflow: 'hidden',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#FFF',
  },
  subtitle: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },
  toggleBtn: {
    marginTop: 24,
    alignItems: 'center',
    paddingVertical: 12,
  },
  toggleText: {
    color: '#3B82F6',
    fontWeight: '600',
    fontSize: 14,
  },
});`
  },
  {
    name: "app/Page003.tsx",
    category: "Pages",
    language: "typescript",
    description: "App Hub / Dashboard. Centers primary navigation cards for all 4 key system areas (Game, Chat, Planning, Profile). Includes a custom theme toggle.",
    code: `import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { getItem, setItem } from '../utils/AsyncStorage';
import Firm003 from '../components/Firm003'; // Dashboard card component

export default function Page003() {
  const router = useRouter();
  const [userName, setUserName] = useState('Developer');
  const [role, setRole] = useState('user');
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [unreadNotifications, setUnreadNotifications] = useState(3);

  useEffect(() => {
    async function loadInfo() {
      const dataStr = await getItem('userData');
      const storedRole = await getItem('userRole');
      const themeVal = await getItem('appTheme');

      if (dataStr) {
        const user = JSON.parse(dataStr);
        setUserName(user.display_name || 'Alumnus');
      }
      if (storedRole) setRole(storedRole);
      if (themeVal) setIsDarkTheme(themeVal === 'dark');
    }
    loadInfo();
  }, []);

  const toggleTheme = async () => {
    const nextTheme = !isDarkTheme;
    setIsDarkTheme(nextTheme);
    await setItem('appTheme', nextTheme ? 'dark' : 'light');
    Alert.alert('Theme Altered', \`Switched locally to \${nextTheme ? 'Dark' : 'Light'} layout.\`);
  };

  const handleLogout = async () => {
    await setItem('userToken', '');
    await setItem('userRole', '');
    router.replace('/Page002');
  };

  return (
    <ScrollView style={[styles.container, !isDarkTheme && styles.containerLight]}>
      {/* Header Profile Section */}
      <View style={styles.topHeader}>
        <View>
          <Text style={[styles.welcomeSub, !isDarkTheme && styles.textLightMuted]}>Welcome back,</Text>
          <Text style={[styles.welcomeTitle, !isDarkTheme && styles.textLightMain]}>
            {userName} <Text style={styles.roleTag}>({role.toUpperCase()})</Text>
          </Text>
        </View>
        <TouchableOpacity style={styles.themeBadge} onPress={toggleTheme}>
          <Text style={styles.themeEmoji}>{isDarkTheme ? '🌙 Dark' : '☀️ Light'}</Text>
        </TouchableOpacity>
      </View>

      {/* Mini Alert Info Cards */}
      <View style={styles.alertCard}>
        <Text style={styles.alertText}>
          📬 You have {unreadNotifications} new messages is waiting on the chat section.
        </Text>
      </View>

      {/* Main Grid Options Wrapper */}
      <View style={styles.gridContainer}>
        {/* Module Card 1: Game */}
        <Firm003
          title="Game Zone"
          subtitle="Reflex test & leaderboard tracker"
          icon="🎮"
          badgeText="ACTIVE"
          isDark={isDarkTheme}
          onPress={() => router.push('/Page004')}
        />

        {/* Module Card 2: Chat */}
        <Firm003
          title="Secure Chat"
          subtitle="Real-time encryption exchange"
          icon="💬"
          badgeText="3 NEW"
          isDark={isDarkTheme}
          onPress={() => router.push('/Page005')}
        />

        {/* Module Card 3: Planning */}
        <Firm003
          title="Planning Schedule"
          subtitle="Time blocking & task execution"
          icon="📅"
          badgeText="5 PLANNED"
          isDark={isDarkTheme}
          onPress={() => router.push('/Page006')}
        />

        {/* Module Card 4: Private Settings */}
        <Firm003
          title="Profile Room"
          subtitle="Edit security & custom skills"
          icon="👤"
          badgeText="MY AREA"
          isDark={isDarkTheme}
          onPress={() => router.push('/Page007')}
        />
      </View>

      {/* Logout Row */}
      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>🔒 SECURELY DISCONNECT ACCOUNT</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    padding: 20,
    paddingTop: 60,
  },
  containerLight: {
    backgroundColor: '#F8FAFC',
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeSub: {
    fontSize: 13,
    color: '#94A3B8',
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFF',
  },
  roleTag: {
    fontSize: 12,
    color: '#3B82F6',
    fontWeight: 'bold',
  },
  textLightMuted: {
    color: '#64748B',
  },
  textLightMain: {
    color: '#0F172A',
  },
  themeBadge: {
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  themeEmoji: {
    color: '#3B82F6',
    fontWeight: 'bold',
    fontSize: 12,
  },
  alertCard: {
    backgroundColor: 'rgba(16, 185, 129, 0.1)',
    borderWidth: 1,
    borderColor: '#10B981',
    padding: 12,
    borderRadius: 8,
    marginBottom: 24,
  },
  alertText: {
    color: '#10B981',
    fontSize: 12,
    fontWeight: '600',
  },
  gridContainer: {
    gap: 16,
  },
  logoutBtn: {
    marginTop: 40,
    marginBottom: 60,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#EF4444',
    borderRadius: 8,
    alignItems: 'center',
    backgroundColor: 'rgba(239, 68, 68, 0.05)',
  },
  logoutText: {
    color: '#EF4444',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1,
  },
});`
  },
  {
    name: "app/Page004.tsx",
    category: "Pages",
    language: "typescript",
    description: "Game Zone. Renders gameplay reflex statistics, loads scoreboards from the backend database, and pushes new scores securely using authorization tokens.",
    code: `import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, TouchableOpacity, ScrollView, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { getItem } from '../utils/AsyncStorage';
import Firm004 from '../components/Firm004'; // Game UI panel layout

export default function Page004() {
  const router = useRouter();
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [saving, setSaving] = useState(false);
  const [scoreboard, setScoreboard] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScoreboard();
  }, []);

  const fetchScoreboard = async () => {
    try {
      const token = await getItem('userToken');
      const response = await fetch('https://firm-labs-api.com/api/game/scores', {
        headers: { 'Authorization': \`Bearer \${token}\` }
      });
      const data = await response.json();
      setScoreboard(data.scores || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleManualGameTap = () => {
    // Basic gameplay reflex simulation
    const addedScore = Math.floor(Math.random() * 120) + 40;
    setScore(score + addedScore);
    if (score + addedScore > level * 1000) {
      setLevel(level + 1);
      Alert.alert('LEVEL UP!', \`Excellent skill! You advanced to level \${level + 1}\`);
    }
  };

  const handleSaveScore = async () => {
    if (score === 0) {
      Alert.alert('No score', 'Please tap around and gain active score before locking it in!');
      return;
    }

    setSaving(true);
    try {
      const token = await getItem('userToken');
      const response = await fetch('https://firm-labs-api.com/api/game/scores', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': \`Bearer \${token}\`
        },
        body: JSON.stringify({ score, level, gameId: 'firm_reflex' }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Saving score hit an error');

      Alert.alert('Score Certified ✅', \`Your score of \${score} was synchronized to official cloud database.\`);
      setScore(0);
      setLevel(1);
      fetchScoreboard();
    } catch (err: any) {
      Alert.alert('Save error', err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>← DASHBOARD</Text>
        </TouchableOpacity>
        <Text style={styles.sectionTitle}>Reflex Arena</Text>
        <Text style={styles.sectionSub}>Test precision clicking. Tap the active node to submit.</Text>
      </View>

      {/* Styled gameplay control card (Firm004) */}
      <Firm004 
        score={score} 
        level={level} 
        onTapTarget={handleManualGameTap}
        onSave={handleSaveScore}
        saving={saving}
      />

      {/* Cloud Leaderboard Section */}
      <View style={styles.leaderboardBox}>
        <Text style={styles.boxTitle}>🏆 GLOBAL LEADERS (SQL DIRECT LOAD)</Text>
        {loading ? (
          <ActivityIndicator size="small" color="#3B82F6" style={{ marginTop: 24 }} />
        ) : scoreboard.length === 0 ? (
          <Text style={styles.emptyText}>No registered scores on scoreboard database.</Text>
        ) : (
          scoreboard.map((row, index) => (
            <View key={index} style={styles.leaderRow}>
              <View style={styles.leaderLeft}>
                <Text style={styles.rankText}>#{index + 1}</Text>
                <Text style={styles.leaderName}>{row.display_name || 'Anonymous'}</Text>
              </View>
              <View style={styles.leaderRight}>
                <Text style={styles.rankScore}>{row.score} pts</Text>
                <Text style={styles.rankLevel}>Lvl {row.level}</Text>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 20,
    paddingTop: 50,
    paddingBottom: 60,
  },
  header: {
    marginBottom: 20,
  },
  backBtn: {
    paddingVertical: 8,
    marginBottom: 12,
  },
  backText: {
    color: '#3B82F6',
    fontWeight: '700',
    fontSize: 12,
    letterSpacing: 1,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  sectionSub: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
  },
  leaderboardBox: {
    marginTop: 28,
    borderWidth: 1,
    borderColor: '#334155',
    backgroundColor: '#1E293B',
    padding: 16,
    borderRadius: 8,
  },
  boxTitle: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#2D3748',
    paddingBottom: 8,
  },
  emptyText: {
    color: '#64748B',
    textAlign: 'center',
    fontSize: 13,
    paddingVertical: 20,
  },
  leaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  leaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  rankText: {
    color: '#3B82F6',
    fontSize: 14,
    fontWeight: '700',
  },
  leaderName: {
    color: '#F1F5F9',
    fontSize: 14,
    fontWeight: '600',
  },
  leaderRight: {
    alignItems: 'flex-end',
  },
  rankScore: {
    color: '#10B981',
    fontSize: 14,
    fontWeight: '700',
  },
  rankLevel: {
    color: '#64748B',
    fontSize: 11,
  },
});`
  },
  {
    name: "app/Page005.tsx",
    category: "Pages",
    language: "typescript",
    description: "Online Chat interface. Displays bidirectional instant message history, appends new messages, and pulls automated answers via the REST APIs.",
    code: `import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Text, TextInput, TouchableOpacity, FlatList, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { getItem } from '../utils/AsyncStorage';
import Firm005 from '../components/Firm005'; // Text bubble layout

export default function Page005() {
  const router = useRouter();
  const [messages, setMessages] = useState<any[]>([]);
  const [inputText, setInputText] = useState('');
  const [userId, setUserId] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    initializeChat();
  }, []);

  const initializeChat = async () => {
    try {
      const token = await getItem('userToken');
      const dataStr = await getItem('userData');
      if (dataStr) {
        const parsed = JSON.parse(dataStr);
        setUserId(parsed.id);
      }

      // Load historic chats from backend database chats table
      const response = await fetch('https://firm-labs-api.com/api/chats', {
        headers: { 'Authorization': \`Bearer \${token}\` }
      });
      const data = await response.json();
      setMessages(data.chats || []);
    } catch (e) {
      console.error('Failed to init chats:', e);
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const messageText = inputText;
    setInputText('');
    setSending(true);

    try {
      const token = await getItem('userToken');
      const response = await fetch('https://firm-labs-api.com/api/chats', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': \`Bearer \${token}\`
        },
        body: JSON.stringify({ message: messageText, receiverId: 'system_bot' }),
      });

      const data = await response.json();
      
      // Update local array with sent state
      setMessages(prev => [...prev, data.sentMessage]);
      setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 100);

      // System Bot will auto reply describing architectural guidelines
      if (data.systemReply) {
        setTimeout(() => {
          setMessages(prev => [...prev, data.systemReply]);
          listRef.current?.scrollToEnd({ animated: true });
        }, 1200);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setSending(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={styles.container}
    >
      <View style={styles.header}>
        <View style={styles.leftRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backText}>← CLOSE</Text>
          </TouchableOpacity>
          <Text style={styles.statusDot}>● ONLINE</Text>
        </View>
        <Text style={styles.title}>Secure Architect-Bot</Text>
        <Text style={styles.channelInfo}>Ask advice on converting concepts into real React Native code.</Text>
      </View>

      {loading ? (
        <View style={styles.loaderBox}>
          <ActivityIndicator size="small" color="#3B82F6" />
          <Text style={styles.loaderText}>Syncing message logs...</Text>
        </View>
      ) : (
        <FlatList
          ref={listRef}
          data={messages}
          keyExtractor={(item) => item.message_id || String(Math.random())}
          contentContainerStyle={styles.scrollList}
          onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
          renderItem={({ item }) => {
            const isMe = item.sender_id === userId;
            return (
              <Firm005 
                message={item.message}
                timestamp={item.created_at}
                isMe={isMe}
                senderName={isMe ? 'You' : 'Architect-Bot'}
              />
            );
          }}
        />
      )}

      {/* Input controller row */}
      <View style={styles.inputBar}>
        <TextInput
          style={styles.inputfield}
          value={inputText}
          onChangeText={setInputText}
          placeholder="Ask about Expo router, layout stylesheets..."
          placeholderTextColor="#64748B"
          editable={!sending}
        />
        <TouchableOpacity style={styles.sendBtn} onPress={handleSendMessage} disabled={sending}>
          <Text style={styles.btnText}>{sending ? '...' : 'SEND'}</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    padding: 20,
    paddingTop: 50,
    backgroundColor: '#1E293B',
    borderBottomWidth: 1,
    borderBottomColor: '#334155',
  },
  leftRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  backBtn: {
    paddingVertical: 4,
  },
  backText: {
    color: '#3B82F6',
    fontWeight: '700',
    fontSize: 12,
  },
  statusDot: {
    color: '#10B981',
    fontWeight: '700',
    fontSize: 10,
    letterSpacing: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFF',
    marginTop: 8,
  },
  channelInfo: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
  },
  loaderBox: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderText: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 8,
  },
  scrollList: {
    padding: 20,
    gap: 16,
  },
  inputBar: {
    flexDirection: 'row',
    padding: 12,
    borderTopWidth: 1,
    borderTopColor: '#334155',
    backgroundColor: '#1E293B',
    alignItems: 'center',
    gap: 8,
  },
  inputfield: {
    flex: 1,
    backgroundColor: '#0F172A',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 10,
    color: '#FFF',
    fontSize: 14,
  },
  sendBtn: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  btnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 13,
  },
});`
  },
  {
    name: "app/Page006.tsx",
    category: "Pages",
    language: "typescript",
    description: "Planner & Time Blocker. Implements REST calls to add, list, toggle status, and delete custom plans/schedule items inside the relational database.",
    code: `import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { getItem } from '../utils/AsyncStorage';
import Firm006 from '../components/Firm006'; // Schedule plan component card

export default function Page006() {
  const router = useRouter();
  const [plans, setPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Creation params
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [creator, setCreator] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const token = await getItem('userToken');
      const response = await fetch('https://firm-labs-api.com/api/plans', {
        headers: { 'Authorization': \`Bearer \${token}\` }
      });
      const data = await response.json();
      setPlans(data.plans || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCreatePlan = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Validation Error', 'Fill in a valid title and mission details.');
      return;
    }

    setSubmitting(true);
    try {
      const token = await getItem('userToken');
      const response = await fetch('https://firm-labs-api.com/api/plans', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': \`Bearer \${token}\`
        },
        body: JSON.stringify({
          title,
          description,
          startDate: new Date().toISOString(),
          endDate: new Date(Date.now() + 86450000).toISOString() // 24 Hours duration default
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      Alert.alert('Plan Formulated 📋', 'Added to relational index database.');
      setTitle('');
      setDescription('');
      fetchPlans();
    } catch (e: any) {
      Alert.alert('Submit failed', e.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleTogglePlanStatus = async (planId: number, currentStatus: string) => {
    try {
      const token = await getItem('userToken');
      const nextStatus = currentStatus === 'completed' ? 'active' : 'completed';

      const response = await fetch(\`https://firm-labs-api.com/api/plans/\${planId}\`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': \`Bearer \${token}\`
        },
        body: JSON.stringify({ status: nextStatus }),
      });

      if (!response.ok) throw new Error('Status update failed');
      fetchPlans();
    } catch (err: any) {
      Alert.alert('Status Error', err.message);
    }
  };

  const handleDeletePlan = async (planId: number) => {
    Alert.alert(
      'Drop Plan',
      'Confirm permanent deletion from database?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Confirm Delete', 
          style: 'destructive',
          onPress: async () => {
            try {
              const token = await getItem('userToken');
              const response = await fetch(\`https://firm-labs-api.com/api/plans/\${planId}\`, {
                method: 'DELETE',
                headers: { 'Authorization': \`Bearer \${token}\` }
              });
              if (!response.ok) throw new Error();
              fetchPlans();
            } catch {
              Alert.alert('Error', 'Unable to delete plan row.');
            }
          }
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>← DASHBOARD</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Plan Builder</Text>
        <Text style={styles.subtitle}>Formulate goals & synchronize timeline tasks.</Text>
      </View>

      {/* Adding Module */}
      <View style={styles.formCard}>
        <Text style={styles.formTitle}>📋 FORMULATED NEW PLAN ROW</Text>
        <TextInput
          style={styles.input}
          placeholder="Plan Title (e.g., Code review)"
          placeholderTextColor="#64748B"
          value={title}
          onChangeText={setTitle}
        />
        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder="Brief instructions / checklist items..."
          placeholderTextColor="#64748B"
          multiline
          numberOfLines={3}
          value={description}
          onChangeText={setDescription}
        />
        <TouchableOpacity 
          style={styles.submitBtn} 
          onPress={handleCreatePlan}
          disabled={submitting}
        >
          <Text style={styles.submitBtnText}>{submitting ? 'ALLOCATING Row...' : 'ALLOCATE Row'}</Text>
        </TouchableOpacity>
      </View>

      {/* Active Schedules Row */}
      <View style={styles.plansContainer}>
        <Text style={styles.sectionTitle}>SYNCED RELATIONAL PLANS ({plans.length})</Text>
        {loading ? (
          <ActivityIndicator size="small" color="#3B82F6" style={{ marginTop: 24 }} />
        ) : plans.length === 0 ? (
          <Text style={styles.emptyText}>Empty set. No schedules synced to DB.</Text>
        ) : (
          plans.map((item) => (
            <Firm006
              key={item.plan_id}
              title={item.title}
              description={item.description}
              status={item.status}
              startDate={item.start_date}
              endDate={item.end_date}
              onToggleStatus={() => handleTogglePlanStatus(item.plan_id, item.status)}
              onDelete={() => handleDeletePlan(item.plan_id)}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 20,
    paddingTop: 50,
    paddingBottom: 60,
  },
  header: {
    marginBottom: 20,
  },
  backBtn: {
    paddingVertical: 8,
    marginBottom: 12,
  },
  backText: {
    color: '#3B82F6',
    fontWeight: '700',
    fontSize: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  subtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginTop: 4,
  },
  formCard: {
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    padding: 16,
    borderRadius: 8,
    marginBottom: 28,
  },
  formTitle: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 14,
  },
  input: {
    backgroundColor: '#0F172A',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 6,
    padding: 12,
    color: '#FFF',
    fontSize: 14,
    marginBottom: 12,
  },
  textarea: {
    height: 70,
    textAlignVertical: 'top',
  },
  submitBtn: {
    backgroundColor: '#3B82F6',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  submitBtnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 13,
  },
  plansContainer: {
    gap: 12,
  },
  sectionTitle: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  emptyText: {
    color: '#64748B',
    textAlign: 'center',
    paddingVertical: 32,
    fontSize: 13,
  },
});`
  },
  {
    name: "app/Page007.tsx",
    category: "Pages",
    language: "typescript",
    description: "Private settings profile. Edits user nationality, skills tagging list, and security passwords. Queries audit history log data for self review.",
    code: `import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Text, ScrollView, TextInput, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { getItem, setItem } from '../utils/AsyncStorage';
import Firm007 from '../components/Firm007'; // User profile visualizer

export default function Page007() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Editable parameters
  const [displayName, setDisplayName] = useState('');
  const [nationality, setNationality] = useState('');
  const [skills, setSkills] = useState('');
  const [bio, setBio] = useState('');
  const [updating, setUpdating] = useState(false);

  // Security password fields
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');

  // Self activity stream logs
  const [activities, setActivities] = useState<any[]>([]);

  useEffect(() => {
    loadUserMetadata();
  }, []);

  const loadUserMetadata = async () => {
    try {
      const token = await getItem('userToken');

      // 1. Fetch user profile data from DB
      const resProfile = await fetch('https://firm-labs-api.com/api/user/profile', {
        headers: { 'Authorization': \`Bearer \${token}\` }
      });
      const dataProfile = await resProfile.json();
      
      setProfile(dataProfile.profile);
      setDisplayName(dataProfile.profile.display_name || '');
      setNationality(dataProfile.profile.nationality || '');
      setSkills(dataProfile.profile.skills?.join(', ') || '');
      setBio(dataProfile.profile.bio || '');

      // 2. Fetch user personal activities log
      const resActivity = await fetch('https://firm-labs-api.com/api/user/activities', {
        headers: { 'Authorization': \`Bearer \${token}\` }
      });
      const dataActivity = await resActivity.json();
      setActivities(dataActivity.activities || []);

    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateProfile = async () => {
    if (!displayName) {
      Alert.alert('Required field', 'Your display name must be complete.');
      return;
    }

    setUpdating(true);
    try {
      const token = await getItem('userToken');
      const response = await fetch('https://firm-labs-api.com/api/user/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': \`Bearer \${token}\`
        },
        body: JSON.stringify({
          displayName,
          nationality,
          skills: skills.split(',').map(s => s.trim()).filter(Boolean),
          bio
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error();

      // Overwrite local userData storage to sync state
      await setItem('userData', JSON.stringify(data.user));
      Alert.alert('Profile Saved ✅', 'Relational tables sync completed.');
      loadUserMetadata();
    } catch {
      Alert.alert('Error', 'Failed to synchronize updates.');
    } finally {
      setUpdating(false);
    }
  };

  const handleChangePassword = async () => {
    if (!oldPassword || !newPassword) {
      Alert.alert('Required', 'Please enter your current and new password.');
      return;
    }

    try {
      const token = await getItem('userToken');
      const response = await fetch('https://firm-labs-api.com/api/user/change-password', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': \`Bearer \${token}\`
        },
        body: JSON.stringify({ oldPassword, newPassword }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.message);

      Alert.alert('Password Modified ✅', 'SHA256 password hash updated on database securely.');
      setOldPassword('');
      setNewPassword('');
    } catch (err: any) {
      Alert.alert('Failed transition', err.message);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingBox}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Syncing Profile details...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Text style={styles.backText}>← DASHBOARD</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Private Room</Text>
      </View>

      {/* Styled Profile details display (Firm007) */}
      {profile && (
        <Firm007
          displayName={displayName}
          email={profile.email}
          nationality={nationality}
          skills={profile.skills || []}
          bio={bio}
        />
      )}

      {/* Form editing card */}
      <View style={styles.formCard}>
        <Text style={styles.cardTitle}>👤 SYNCHRONIZE PROFILE PARAMS</Text>
        <TextInput
          style={styles.input}
          placeholder="Display Name"
          placeholderTextColor="#64748B"
          value={displayName}
          onChangeText={setDisplayName}
        />
        <TextInput
          style={styles.input}
          placeholder="Nationality (e.g. Thai, American)"
          placeholderTextColor="#64748B"
          value={nationality}
          onChangeText={setNationality}
        />
        <TextInput
          style={styles.input}
          placeholder="Skills (Comma-separated: React Native, Drizzle, Expo)"
          placeholderTextColor="#64748B"
          value={skills}
          onChangeText={setSkills}
        />
        <TextInput
          style={[styles.input, styles.textarea]}
          placeholder="Personal bio statement..."
          placeholderTextColor="#64748B"
          multiline
          value={bio}
          onChangeText={setBio}
        />
        <TouchableOpacity style={styles.saveBtn} onPress={handleUpdateProfile} disabled={updating}>
          <Text style={styles.saveBtnText}>{updating ? 'SYNCING...' : 'SYNC REGISTRY'}</Text>
        </TouchableOpacity>
      </View>

      {/* Edit Password Card */}
      <View style={styles.formCard}>
        <Text style={styles.cardTitle}>🔑 ACCESS SECURITY CONFIG</Text>
        <TextInput
          style={styles.input}
          placeholder="Current Password"
          placeholderTextColor="#64748B"
          secureTextEntry
          value={oldPassword}
          onChangeText={setOldPassword}
        />
        <TextInput
          style={styles.input}
          placeholder="New Password"
          placeholderTextColor="#64748B"
          secureTextEntry
          value={newPassword}
          onChangeText={setNewPassword}
        />
        <TouchableOpacity style={styles.saveBtn} onPress={handleChangePassword}>
          <Text style={styles.saveBtnText}>COMMIT HASH PREPARATION</Text>
        </TouchableOpacity>
      </View>

      {/* Self activity log box */}
      <View style={styles.auditBox}>
        <Text style={styles.auditTitle}>🕵️‍♂️ ACCOUNT STREAMS (UserActivity Table Query)</Text>
        {activities.length === 0 ? (
          <Text style={styles.emptyLogsText}>No recent connection history lines traced.</Text>
        ) : (
          activities.map((item, index) => (
            <View key={index} style={styles.logLine}>
              <Text style={styles.logDot}>•</Text>
              <View style={styles.logDetail}>
                <Text style={styles.logAction}>Session login recorded</Text>
                <Text style={styles.logTime}>{new Date(item.login_time).toLocaleString()} on {item.device_name || 'Expo Simulator'}</Text>
              </View>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 20,
    paddingTop: 50,
    paddingBottom: 60,
  },
  loadingBox: {
    flex: 1,
    backgroundColor: '#0F172A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: '#64748B',
    fontSize: 13,
    marginTop: 12,
  },
  header: {
    marginBottom: 20,
  },
  backBtn: {
    paddingVertical: 8,
    marginBottom: 12,
  },
  backText: {
    color: '#3B82F6',
    fontWeight: '700',
    fontSize: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#FFF',
  },
  formCard: {
    backgroundColor: '#1E293B',
    borderWidth: 1,
    borderColor: '#334155',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  cardTitle: {
    color: '#64748B',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 14,
  },
  input: {
    backgroundColor: '#0F172A',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 6,
    padding: 12,
    color: '#FFF',
    fontSize: 14,
    marginBottom: 12,
  },
  textarea: {
    height: 60,
    textAlignVertical: 'top',
  },
  saveBtn: {
    backgroundColor: '#3B82F6',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#FFF',
    fontWeight: '700',
    fontSize: 13,
  },
  auditBox: {
    marginTop: 20,
    borderWidth: 1,
    borderColor: '#EF4444',
    backgroundColor: 'rgba(239, 68, 68, 0.02)',
    padding: 16,
    borderRadius: 8,
  },
  auditTitle: {
    color: '#EF4444',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 2,
    marginBottom: 16,
  },
  emptyLogsText: {
    color: '#64748B',
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 14,
  },
  logLine: {
    flexDirection: 'row',
    gap: 8,
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  logDot: {
    color: '#EF4444',
    fontSize: 16,
    lineHeight: 18,
  },
  logDetail: {
    flex: 1,
  },
  logAction: {
    color: '#F1F5F9',
    fontSize: 13,
    fontWeight: '600',
  },
  logTime: {
    color: '#64748B',
    fontSize: 11,
    marginTop: 2,
  },
});`
  },
  {
    name: "utils/AsyncStorage.js",
    category: "Local Storage",
    language: "javascript",
    description: "Expo / React Native Local Storage Layer. Connects natively to @react-native-async-storage/async-storage for offline variables caching.",
    code: `import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Persists an item value in local hardware flash storage securely.
 * @param {string} key 
 * @param {string} value 
 */
export const setItem = async (key, value) => {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {
    console.error('AsyncStorage Write Event Failed:', error);
    throw error;
  }
};

/**
 * Loads an item cached inside local application variables storage.
 * @param {string} key 
 * @returns {Promise<string|null>}
 */
export const getItem = async (key) => {
  try {
    const value = await AsyncStorage.getItem(key);
    return value;
  } catch (error) {
    console.error('AsyncStorage LookUp Event Failed:', error);
    return null;
  }
};

/**
 * Safely purges an index row inside local variables sandbox.
 * @param {string} key 
 */
export const removeItem = async (key) => {
  try {
    await AsyncStorage.removeItem(key);
  } catch (error) {
    console.error('AsyncStorage Purge Failure:', error);
    throw error;
  }
};

/**
 * Flushes all non-essential items, avoiding memory leaks.
 */
export const clearStorage = async () => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('AsyncStorage Clear Truncate Event Failed:', error);
    throw error;
  }
};`
  },
  {
    name: "components/Firm001.tsx",
    category: "Components",
    language: "typescript",
    description: "Splash Header Component. Embellishes beautiful loading banners, brand icons, and state messages.",
    code: `import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';

interface Firm001Props {
  heading: string;
  sub: string;
}

export default function Firm001({ heading, sub }: Firm001Props) {
  return (
    <View style={styles.block}>
      <View style={styles.accentBar} />
      <Text style={styles.badge}>EXPO SDK 54 ENVIRONMENT</Text>
      <Text style={styles.heading}>{heading}</Text>
      <Text style={styles.sub}>{sub}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  block: {
    backgroundColor: '#1E293B',
    borderRadius: 8,
    padding: 24,
    width: '100%',
    alignItems: 'center',
    position: 'relative',
    borderWidth: 1,
    borderColor: '#334155',
  },
  accentBar: {
    position: 'absolute',
    top: 0,
    left: 20,
    right: 20,
    height: 3,
    backgroundColor: '#3B82F6',
    borderBottomLeftRadius: 2,
    borderBottomRightRadius: 2,
  },
  badge: {
    color: '#3B82F6',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  heading: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFF',
    letterSpacing: 2,
  },
  sub: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 4,
  },
});`
  },
  {
    name: "components/Firm002.tsx",
    category: "Components",
    language: "typescript",
    description: "Authorization Card Component. Wraps input fields and handles floating register/login mode UI changes.",
    code: `import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';

interface Firm002Props {
  isRegister: boolean;
  displayName: string;
  setDisplayName: (val: string) => void;
  email: string;
  setEmail: (val: string) => void;
  password: string;
  setPassword: (val: string) => void;
  nationality: string;
  setNationality: (val: string) => void;
  skills: string;
  setSkills: (val: string) => void;
  loading: boolean;
  onSubmit: () => void;
}

export default function Firm002(props: Firm002Props) {
  return (
    <View style={styles.card}>
      {props.isRegister && (
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Display Name *</Text>
          <TextInput
            style={styles.field}
            value={props.displayName}
            onChangeText={props.setDisplayName}
            placeholder="John Doe"
            placeholderTextColor="#475569"
          />
        </View>
      )}

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Email Address *</Text>
        <TextInput
          style={styles.field}
          value={props.email}
          onChangeText={props.setEmail}
          placeholder="developer@firm.com"
          placeholderTextColor="#475569"
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Secret Password *</Text>
        <TextInput
          style={styles.field}
          value={props.password}
          onChangeText={props.setPassword}
          placeholder="••••••••••••"
          placeholderTextColor="#475569"
          secureTextEntry
        />
      </View>

      {props.isRegister && (
        <>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nationality</Text>
            <TextInput
              style={styles.field}
              value={props.nationality}
              onChangeText={props.setNationality}
              placeholder="Thai"
              placeholderTextColor="#475569"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Skills (Comma Separated)</Text>
            <TextInput
              style={styles.field}
              value={props.skills}
              onChangeText={props.setSkills}
              placeholder="React Native, Expo, REST API"
              placeholderTextColor="#475569"
            />
          </View>
        </>
      )}

      <TouchableOpacity 
        style={styles.submitBtn} 
        onPress={props.onSubmit}
        disabled={props.loading}
      >
        {props.loading ? (
          <ActivityIndicator size="small" color="#FFF" />
        ) : (
          <Text style={styles.submitBtnText}>
            {props.isRegister ? 'SECURELY CREATE REGISTER' : 'SECURELY AUTHORIZE ACCESS'}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 8,
    padding: 20,
    gap: 16,
  },
  inputGroup: {
    gap: 6,
  },
  label: {
    color: '#94A3B8',
    fontSize: 12,
    fontWeight: '700',
  },
  field: {
    backgroundColor: '#0F172A',
    borderRadius: 6,
    padding: 12,
    borderColor: '#334155',
    borderWidth: 1,
    color: '#FFF',
    fontSize: 14,
  },
  submitBtn: {
    backgroundColor: '#3B82F6',
    borderRadius: 6,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  submitBtnText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 12,
    letterSpacing: 1.5,
  },
});`
  },
  {
    name: "components/Firm003.tsx",
    category: "Components",
    language: "typescript",
    description: "App Hub Grid Cell. Controls active buttons linking secondary pages, featuring notifications and status tags.",
    code: `import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';

interface Firm003Props {
  title: string;
  subtitle: string;
  icon: string;
  badgeText?: string;
  isDark: boolean;
  onPress: () => void;
}

export default function Firm003(props: Firm003Props) {
  return (
    <TouchableOpacity 
      style={[styles.card, props.isDark ? styles.cardDark : styles.cardLight]} 
      onPress={props.onPress}
    >
      <View style={styles.rightSide}>
        <View style={styles.iconCircle}>
          <Text style={styles.iconTxt}>{props.icon}</Text>
        </View>
        <View style={styles.textBlock}>
          <Text style={[styles.title, props.isDark ? styles.textDark : styles.textLight]}>
            {props.title}
          </Text>
          <Text style={styles.subtitle}>{props.subtitle}</Text>
        </View>
      </View>
      {props.badgeText && (
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{props.badgeText}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 8,
    borderWidth: 1,
  },
  cardDark: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
  },
  cardLight: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E2E8F0',
    shadowColor: '#94A3B8',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  rightSide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(59, 130, 246, 0.12)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconTxt: {
    fontSize: 20,
  },
  textBlock: {
    gap: 2,
  },
  title: {
    fontSize: 16,
    fontWeight: '800',
  },
  textDark: {
    color: '#FFF',
  },
  textLight: {
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 12,
    color: '#64748B',
  },
  badge: {
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    color: '#3B82F6',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
});`
  },
  {
    name: "components/Firm004.tsx",
    category: "Components",
    language: "typescript",
    description: "Gameplay HUD controller. Displays live score totals, sliders, and controls score lock action buttons.",
    code: `import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';

interface Firm004Props {
  score: number;
  level: number;
  onTapTarget: () => void;
  onSave: () => void;
  saving: boolean;
}

export default function Firm004(props: Firm004Props) {
  // Compute progress for current level
  const pointsNeeded = props.level * 1000;
  const progressRatio = Math.min(props.score / pointsNeeded, 1);

  return (
    <View style={styles.container}>
      {/* HUD Stats */}
      <View style={styles.hudBar}>
        <View style={styles.hudPanel}>
          <Text style={styles.label}>REACTION LEVEL</Text>
          <Text style={styles.levelVal}>LVL {props.level}</Text>
        </View>
        <View style={[styles.hudPanel, styles.alignRight]}>
          <Text style={styles.label}>SYNCABLE SCORES</Text>
          <Text style={styles.scoreVal}>{props.score}</Text>
        </View>
      </View>

      {/* Progress slider bar */}
      <View style={styles.progressSection}>
        <View style={styles.progressBarBg}>
          <View style={[styles.progressBarFill, { width: \`\${progressRatio * 100}%\` }]} />
        </View>
        <Text style={styles.progressLabel}>
          {props.score} / {pointsNeeded} PTS TO STAGE {props.level + 1}
        </Text>
      </View>

      {/* Interactive Reflex Node (Game target) */}
      <TouchableOpacity style={styles.reactionGrid} onPress={props.onTapTarget}>
        <View style={styles.ripplePulse} />
        <Text style={styles.tapText}>TAP FAST</Text>
        <Text style={styles.tapDesc}>+XP Multiplier Ready</Text>
      </TouchableOpacity>

      {/* Transmit action */}
      <TouchableOpacity 
        style={styles.saveBtn} 
        onPress={props.onSave}
        disabled={props.saving}
      >
        {props.saving ? (
          <ActivityIndicator size="small" color="#FFF" />
        ) : (
          <Text style={styles.saveBtnText}>🔒 POST CERTIFIED REFLEX SCORE</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 8,
    padding: 20,
    gap: 20,
  },
  hudBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  hudPanel: {
    gap: 4,
  },
  alignRight: {
    alignItems: 'flex-end',
  },
  label: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  levelVal: {
    color: '#3B82F6',
    fontSize: 22,
    fontWeight: '800',
  },
  scoreVal: {
    color: '#10B981',
    fontSize: 22,
    fontWeight: '800',
  },
  progressSection: {
    gap: 6,
  },
  progressBarBg: {
    height: 6,
    backgroundColor: '#0F172A',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 3,
  },
  progressLabel: {
    color: '#64748B',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  reactionGrid: {
    height: 140,
    backgroundColor: '#0F172A',
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  ripplePulse: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(5b, 130, 246, 0.1)',
    borderWidth: 1,
    borderColor: 'rgba(5b, 130, 246, 0.3)',
  },
  tapText: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 2,
  },
  tapDesc: {
    color: '#3B82F6',
    fontSize: 11,
    fontWeight: '600',
    marginTop: 4,
  },
  saveBtn: {
    backgroundColor: '#10B981',
    borderRadius: 6,
    padding: 14,
    alignItems: 'center',
  },
  saveBtnText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 11,
    letterSpacing: 1,
  },
});`
  },
  {
    name: "components/Firm005.tsx",
    category: "Components",
    language: "typescript",
    description: "Message Exchange Bubble. Beautifully alignments bubbles side-by-side with sender tag elements.",
    code: `import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Firm005Props {
  message: string;
  timestamp: string;
  isMe: boolean;
  senderName: string;
}

export default function Firm005(props: Firm005Props) {
  const timeStr = new Date(props.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return (
    <View style={[styles.bubbleLine, props.isMe ? styles.alignMe : styles.alignOther]}>
      <Text style={styles.senderLabel}>
        {props.senderName}
      </Text>
      <View style={[styles.bubbleBox, props.isMe ? styles.boxMe : styles.boxOther]}>
        <Text style={[styles.messageText, props.isMe ? styles.textMe : styles.textOther]}>
          {props.message}
        </Text>
        <Text style={[styles.timeLabel, props.isMe ? styles.textMeMuted : styles.textOtherMuted]}>
          {timeStr}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bubbleLine: {
    maxWidth: '80%',
    gap: 4,
  },
  alignMe: {
    alignSelf: 'flex-end',
    alignItems: 'flex-end',
  },
  alignOther: {
    alignSelf: 'flex-start',
    alignItems: 'flex-start',
  },
  senderLabel: {
    color: '#475569',
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  bubbleBox: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
  },
  boxMe: {
    backgroundColor: '#3B82F6',
    borderTopRightRadius: 2,
  },
  boxOther: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
    borderWidth: 1,
    borderTopLeftRadius: 2,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  textMe: {
    color: '#FFF',
  },
  textOther: {
    color: '#F1F5F9',
  },
  timeLabel: {
    fontSize: 9,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
  textMeMuted: {
    color: 'rgba(255,255,255,0.7)',
  },
  textOtherMuted: {
    color: '#64748B',
  },
});`
  },
  {
    name: "components/Firm006.tsx",
    category: "Components",
    language: "typescript",
    description: "Planner Schedule Card. Outlines titles, timestamps, and interactive cross status icons.",
    code: `import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Firm006Props {
  title: string;
  description: string;
  status: string; // active, completed
  startDate: string;
  endDate: string;
  onToggleStatus: () => void;
  onDelete: () => void;
}

export default function Firm006(props: Firm006Props) {
  const isCompleted = props.status === 'completed';
  const startStr = new Date(props.startDate).toLocaleDateString([], { month: 'short', day: 'numeric' });

  return (
    <View style={[styles.card, isCompleted && styles.cardCompleted]}>
      <View style={styles.leftRow}>
        {/* Toggle complete button */}
        <TouchableOpacity 
          style={[styles.statusToggle, isCompleted ? styles.toggleCheck : styles.toggleUncheck]} 
          onPress={props.onToggleStatus}
        >
          {isCompleted && <Text style={styles.checkMark}>✓</Text>}
        </TouchableOpacity>

        {/* Text descriptions */}
        <View style={styles.textGroup}>
          <Text style={[styles.title, isCompleted && styles.textStrikethrough]}>
            {props.title}
          </Text>
          <Text style={styles.desc}>{props.description}</Text>
          <Text style={styles.timeline}>⏰ START: {startStr}</Text>
        </View>
      </View>

      {/* Delete trigger */}
      <TouchableOpacity style={styles.delBtn} onPress={props.onDelete}>
        <Text style={styles.delTxt}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 8,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardCompleted: {
    opacity: 0.5,
    backgroundColor: 'rgba(30, 41, 59, 0.4)',
  },
  leftRow: {
    flexDirection: 'row',
    gap: 12,
    flex: 1,
    alignItems: 'center',
  },
  statusToggle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleCheck: {
    backgroundColor: '#10B981',
    borderColor: '#10B981',
  },
  toggleUncheck: {
    borderColor: '#64748B',
  },
  checkMark: {
    color: '#FFF',
    fontSize: 11,
    fontWeight: '800',
  },
  textGroup: {
    flex: 1,
    gap: 2,
  },
  title: {
    color: '#F1F5F9',
    fontSize: 15,
    fontWeight: '700',
  },
  textStrikethrough: {
    textDecorationLine: 'line-through',
    color: '#64748B',
  },
  desc: {
    color: '#94A3B8',
    fontSize: 12,
  },
  timeline: {
    color: '#3B82F6',
    fontSize: 10,
    fontWeight: '700',
    marginTop: 4,
    letterSpacing: 0.5,
  },
  delBtn: {
    padding: 8,
  },
  delTxt: {
    color: '#EF4444',
    fontWeight: 'bold',
    fontSize: 14,
  },
});`
  },
  {
    name: "components/Firm007.tsx",
    category: "Components",
    language: "typescript",
    description: "Avatar Picker & User profile HUD. Displays custom avatar selections, nationalities, and tag listings.",
    code: `import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

interface Firm007Props {
  displayName: string;
  email: string;
  nationality: string;
  skills: string[];
  bio: string;
}

export default function Firm007(props: Firm007Props) {
  return (
    <View style={styles.container}>
      {/* Top Banner and Avatar section */}
      <View style={styles.topBanner}>
        <View style={styles.avatarShape}>
          <Text style={styles.avatarLetter}>
            {props.displayName ? props.displayName.charAt(0).toUpperCase() : 'F'}
          </Text>
        </View>
        <Text style={styles.name}>{props.displayName || 'Unknown Student'}</Text>
        <Text style={styles.email}>{props.email || 'developer@firmlabs.com'}</Text>
      </View>

      {/* Info items */}
      <View style={styles.bioArea}>
        <Text style={styles.label}>NATIVE BIO</Text>
        <Text style={styles.bioText}>{props.bio || 'This student has not formulated a personal bio statement yet.'}</Text>
      </View>

      {/* Metadata tags */}
      <View style={styles.tagGrid}>
        <View style={styles.cardItem}>
          <Text style={styles.cardLabel}>REGISTRY LAND</Text>
          <Text style={styles.cardContent}>🇹🇭 {props.nationality || 'Thai'}</Text>
        </View>

        <View style={styles.cardItem}>
          <Text style={styles.cardLabel}>CAPABILITIES</Text>
          <View style={styles.skillsFlow}>
            {props.skills.length === 0 ? (
              <Text style={styles.noSkills}>None Specified</Text>
            ) : (
              props.skills.map((tag, index) => (
                <View key={index} style={styles.tag}>
                  <Text style={styles.tagText}>{tag}</Text>
                </View>
              ))
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#1E293B',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 8,
    padding: 20,
    gap: 16,
    marginBottom: 20,
  },
  topBanner: {
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#2D3748',
    paddingBottom: 16,
  },
  avatarShape: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#3B82F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarLetter: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: '800',
  },
  name: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: '800',
  },
  email: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 2,
  },
  bioArea: {
    gap: 6,
  },
  label: {
    color: '#64748B',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  bioText: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 18,
  },
  tagGrid: {
    gap: 12,
    marginTop: 4,
  },
  cardItem: {
    backgroundColor: '#0F172A',
    borderColor: '#334155',
    borderWidth: 1,
    borderRadius: 6,
    padding: 12,
    gap: 6,
  },
  cardLabel: {
    color: '#475569',
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  cardContent: {
    color: '#F1F5F9',
    fontSize: 13,
    fontWeight: '700',
  },
  skillsFlow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    backgroundColor: 'rgba(5b, 130, 246, 0.1)',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  tagText: {
    color: '#3B82F6',
    fontSize: 11,
    fontWeight: '600',
  },
  noSkills: {
    color: '#64748B',
    fontSize: 11,
  },
});`
  },
  {
    name: "database/schema.sql",
    category: "Database Schema",
    language: "sql",
    description: "DDL Database Definition Script. Provisions the 9 complete tables (Users, Profiles, Games, Scores, Chats, Plans, Notifications, Activities, AdminLogs) with relations.",
    code: `-- ----------------------------------------------------
-- DATABASE DESIGN (EXPO SDK 54 STUDY CENTER)
-- SCHEMA TO PROVISION POSTGRESQL / SQLITE TABLES
-- ----------------------------------------------------

-- 1. Users Security Credentials Authentication Table
CREATE TABLE IF NOT EXISTS Users (
  id VARCHAR(64) PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL, -- SHA256 hashed password
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  last_login TIMESTAMP,
  login_count INTEGER DEFAULT 0
);

-- Index for instant check log-ins
CREATE INDEX IF NOT EXISTS idx_users_email ON Users(email);

-- 2. Profiles Demographics & Dynamic Tags Table
CREATE TABLE IF NOT EXISTS Profiles (
  user_id VARCHAR(64) PRIMARY KEY REFERENCES Users(id) ON DELETE CASCADE,
  display_name VARCHAR(255) NOT NULL,
  nationality VARCHAR(100) DEFAULT 'Thai',
  skills TEXT[], -- Array mapping for tags storage
  bio TEXT,
  avatar VARCHAR(255) DEFAULT 'default_avatar.png',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Games Database Registry Table
CREATE TABLE IF NOT EXISTS Games (
  game_id VARCHAR(64) PRIMARY KEY,
  game_name VARCHAR(100) NOT NULL,
  description TEXT
);

-- Pre-seed default games list
INSERT INTO Games (game_id, game_name, description) VALUES 
('firm_reflex', 'Reflex Node Arena', 'Rapid reflex target speed tap game to verify device frames render latency.')
ON CONFLICT (game_id) DO NOTHING;

-- 4. GameScores Records Tracing Board
CREATE TABLE IF NOT EXISTS GameScores (
  score_id SERIAL PRIMARY KEY,
  user_id VARCHAR(64) REFERENCES Users(id) ON DELETE CASCADE,
  game_id VARCHAR(64) REFERENCES Games(game_id) ON DELETE CASCADE,
  score INTEGER NOT NULL,
  level INTEGER DEFAULT 1,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 5. Chats Encrypted Conversation History Table
CREATE TABLE IF NOT EXISTS Chats (
  message_id VARCHAR(64) PRIMARY KEY,
  sender_id VARCHAR(64) REFERENCES Users(id) ON DELETE CASCADE,
  receiver_id VARCHAR(64) NOT NULL, -- 'system_bot' or target ID
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(20) DEFAULT 'delivered' -- sent, delivered, read
);

-- 6. Plans Timed Task Planner Row Table
CREATE TABLE IF NOT EXISTS Plans (
  plan_id SERIAL PRIMARY KEY,
  user_id VARCHAR(64) REFERENCES Users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  start_date TIMESTAMP,
  end_date TIMESTAMP,
  status VARCHAR(50) DEFAULT 'active' -- active, completed, archive
);

-- 7. Notifications Event Banner Alert Queue
CREATE TABLE IF NOT EXISTS Notifications (
  notification_id SERIAL PRIMARY KEY,
  user_id VARCHAR(64) REFERENCES Users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 8. UserActivity Connection History Logs (Security Audits)
CREATE TABLE IF NOT EXISTS UserActivity (
  activity_id SERIAL PRIMARY KEY,
  user_id VARCHAR(64) REFERENCES Users(id) ON DELETE CASCADE,
  login_time TIMESTAMP NOT NULL,
  logout_time TIMESTAMP,
  device_name VARCHAR(150),
  app_version VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 9. AdminLogs Modification Audit Tracking Table
CREATE TABLE IF NOT EXISTS AdminLogs (
  log_id SERIAL PRIMARY KEY,
  admin_id VARCHAR(64) REFERENCES Users(id) ON DELETE CASCADE,
  target_user_id VARCHAR(64) REFERENCES Users(id) ON DELETE CASCADE,
  action VARCHAR(100) NOT NULL,  -- 'update_profile', 'reset_game_scores'
  old_value TEXT,
  new_value TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);`
  },
  {
    name: "server/authApi.ts",
    category: "Backend API",
    language: "typescript",
    description: "Express Auth API implementation. Performs secure registration, login checks, SHA256 simulation, and assigns JWT tokens.",
    code: `import express, { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import jwt from 'jsonwebtoken';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'firm_secret_signature';

// Simulated DB collections matching schema logic
const usersDb: any[] = [];
const profilesDb: any[] = [];
const activitiesDb: any[] = [];

/**
 * 🔐 Register Route: POST /api/auth/register
 */
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { email, password, displayName, nationality, skills } = req.body;

    if (!email || !password || !displayName) {
      return res.status(400).json({ message: 'Missing required credential inputs.' });
    }

    // Check duplicate
    const exists = usersDb.find(u => u.email === email.toLowerCase());
    if (exists) {
      return res.status(409).json({ message: 'User credentials taken.' });
    }

    const userId = uuidv4();
    const fakeHash = 'sha256_' + Buffer.from(password).toString('base64'); // Mock sha256

    const newUser = {
      id: userId,
      email: email.toLowerCase(),
      password_hash: fakeHash,
      role: email.includes('admin') ? 'admin' : 'user', // Basic RBAC trigger
      created_at: new Date().toISOString(),
      login_count: 1
    };

    const newProfile = {
      user_id: userId,
      display_name: displayName,
      nationality: nationality || 'Thai',
      skills: skills || [],
      bio: '',
      avatar: 'default_avatar.png'
    };

    usersDb.push(newUser);
    profilesDb.push(newProfile);

    // Dynamic Activity log trace
    activitiesDb.push({
      activity_id: activitiesDb.length + 1,
      user_id: userId,
      login_time: new Date().toISOString(),
      device_name: 'Expo Go Phone Simulator',
      app_version: 'SDK 54'
    });

    const token = jwt.sign({ userId, role: newUser.role }, JWT_SECRET, { expiresIn: '7d' });

    res.status(201).json({
      message: 'Account provisioned successfully.',
      token,
      user: {
        id: userId,
        email: newUser.email,
        role: newUser.role,
        display_name: newProfile.display_name,
        nationality: newProfile.nationality,
        skills: newProfile.skills
      }
    });
  } catch (err) {
    res.status(500).json({ message: 'Internal stack error.' });
  }
});`
  }
];
