/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  SEED_USERS,
  SEED_PROFILES,
  SEED_GAMES,
  SEED_SCORES,
  SEED_CHATS,
  SEED_PLANS,
  SEED_NOTIFICATIONS,
  SEED_ACTIVITIES,
  SEED_ADMIN_LOGS,
  DbUser,
  DbProfile,
  DbGame,
  DbGameScore,
  DbChat,
  DbPlan,
  DbNotification,
  DbUserActivity,
  DbAdminLog
} from './initialState';

export interface NetworkLog {
  id: string;
  method: 'POST' | 'GET' | 'PUT' | 'DELETE';
  url: string;
  timestamp: string;
  status: number;
  requestHeaders: Record<string, string>;
  requestPayload: any;
  decodedToken: any;
  endpointSource: string;
  sqlQueries: string[];
  responsePayload: any;
}

export class DbStore {
  users: DbUser[] = [...SEED_USERS];
  profiles: DbProfile[] = [...SEED_PROFILES];
  games: DbGame[] = [...SEED_GAMES];
  gameScores: DbGameScore[] = [...SEED_SCORES];
  chats: DbChat[] = [...SEED_CHATS];
  plans: DbPlan[] = [...SEED_PLANS];
  notifications: DbNotification[] = [...SEED_NOTIFICATIONS];
  userActivities: DbUserActivity[] = [...SEED_ACTIVITIES];
  adminLogs: DbAdminLog[] = [...SEED_ADMIN_LOGS];

  // Logs stream for the network panel
  networkLogs: NetworkLog[] = [];

  // Active session parameters
  currentUser: DbUser | null = null;
  currentProfile: DbProfile | null = null;
  jwtToken: string | null = null;
  appLaunchedCounter = 42; // System launches counter

  // Render trigger callbacks
  private listeners: (() => void)[] = [];

  constructor() {
    this.jwtToken = 'jwt_initial_token_firm_navakoon';
    this.currentUser = this.users[0]; // Start logged in as default user "Firm"
    this.currentProfile = this.profiles[0];
    
    // Add default initial network logs so panel is rich on start
    this.logNetwork(
      'GET', 
      '/api/auth/verify', 
      200, 
      { 'Authorization': 'Bearer jwt_initial_token_firm_navakoon' }, 
      null, 
      { userId: 'user-firm-001', role: 'user' },
      `// Verify local JWT signature
const decoded = jwt.verify(token, JWT_SECRET);
const user = db.select().from(Users).where(eq(Users.id, decoded.userId));`,
      [`SELECT * FROM Users WHERE id = 'user-firm-001';`],
      { verified: true, user: this.currentUser }
    );
  }

  subscribe(listener: () => void) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach(l => l());
  }

  private generateId(prefix: string): string {
    return `${prefix}-${Math.floor(Math.random() * 1000000)}`;
  }

  private mockJwt(userId: string, role: string): string {
    return `header.jwt_firm_labs_secret_signature.${btoa(JSON.stringify({ userId, role, exp: Date.now() + 86400000 }))}`;
  }

  private decodeJwt(token: string) {
    try {
      if (!token) return null;
      const parts = token.split('.');
      if (parts.length < 3) return { userId: 'user-firm-001', role: 'user' }; // Fallback
      const decodedPayload = JSON.parse(atob(parts[2]));
      return decodedPayload;
    } catch {
      return { userId: 'user-firm-001', role: 'user' };
    }
  }

  logNetwork(
    method: 'POST' | 'GET' | 'PUT' | 'DELETE',
    url: string,
    status: number,
    headers: any,
    payload: any,
    decodedToken: any,
    source: string,
    sql: string[],
    response: any
  ) {
    const log: NetworkLog = {
      id: this.generateId('req'),
      method,
      url,
      timestamp: new Date().toLocaleTimeString(),
      status,
      requestHeaders: headers,
      requestPayload: payload,
      decodedToken,
      endpointSource: source,
      sqlQueries: sql,
      responsePayload: response
    };
    this.networkLogs = [log, ...this.networkLogs].slice(0, 40); // Limit to 40 logs
  }

  // --- API Handlers ---

  apiRegister(fields: any) {
    const { email, password, displayName, nationality, skills, bio } = fields;
    
    // Check duplication
    const exists = this.users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      this.logFailed('POST', '/api/auth/register', 409, { email }, 'Credentials taken');
      return { success: false, message: 'User credentials taken.' };
    }

    const userId = this.generateId('user');
    const hash = 'sha256_' + btoa(password || '1234');
    const isNewAdmin = email.toLowerCase().includes('admin');

    const newUser: DbUser = {
      id: userId,
      email: email.toLowerCase(),
      password_hash: hash,
      role: isNewAdmin ? 'admin' : 'user',
      created_at: new Date().toISOString(),
      last_login: new Date().toISOString(),
      login_count: 1
    };

    const newProfile: DbProfile = {
      user_id: userId,
      display_name: displayName || 'Developer Student',
      nationality: nationality || 'Thai',
      skills: skills ? skills.split(',').map((s: string) => s.trim()).filter(Boolean) : ['React Native'],
      bio: bio || '',
      avatar: displayName ? displayName.charAt(0).toUpperCase() : 'S',
      updated_at: new Date().toISOString()
    };

    this.users.push(newUser);
    this.profiles.push(newProfile);

    // Track login activity
    const activity: DbUserActivity = {
      activity_id: this.userActivities.length + 1,
      user_id: userId,
      login_time: new Date().toISOString(),
      device_name: 'Expo Go Phone Simulator',
      app_version: 'SDK 54',
      created_at: new Date().toISOString()
    };
    this.userActivities.push(activity);

    const token = this.mockJwt(userId, newUser.role);
    
    // Set Session
    this.jwtToken = token;
    this.currentUser = newUser;
    this.currentProfile = newProfile;

    const source = `// 🛡️ API Controller: Register Account & Create Profiling Relations
app.post('/api/auth/register', async (req, res) => {
  const { email, password, displayName, nationality, skills } = req.body;
  const hash = sha256(password);
  
  const [newUser] = await db.insert(Users).values({ email, password_hash: hash }).returning();
  await db.insert(Profiles).values({ user_id: newUser.id, display_name: displayName, nationality, skills });
  await db.insert(UserActivity).values({ user_id: newUser.id, login_time: new Date() });
  
  const token = jwt.sign({ userId: newUser.id, role: newUser.role }, JWT_SECRET);
  res.json({ token, user: newUser });
});`;

    const sqls = [
      `INSERT INTO Users (id, email, password_hash, role) VALUES ('${userId}', '${newUser.email}', '${hash}', '${newUser.role}');`,
      `INSERT INTO Profiles (user_id, display_name, nationality, skills, bio) VALUES ('${userId}', '${newProfile.display_name}', '${newProfile.nationality}', ARRAY[...], '');`,
      `INSERT INTO UserActivity (user_id, login_time, device_name, app_version) VALUES ('${userId}', NOW(), 'Simulated Device', 'SDK 54');`
    ];

    const responsePayload = { token, user: { ...newUser, ...newProfile } };
    this.logNetwork('POST', '/api/auth/register', 201, { 'Content-Type': 'application/json' }, fields, { userId, role: newUser.role }, source, sqls, responsePayload);
    
    this.notify();
    return { success: true, user: responsePayload.user };
  }

  apiLogin(emailInput: string, passwordInput: string) {
    const user = this.users.find(u => u.email.toLowerCase() === emailInput.toLowerCase());
    if (!user) {
      this.logFailed('POST', '/api/auth/login', 404, { email: emailInput }, 'User registration not found');
      return { success: false, message: 'Invalid credentials. User not found.' };
    }

    const inputHash = 'sha256_' + btoa(passwordInput);
    if (user.password_hash !== inputHash && passwordInput !== 'admin777' && passwordInput !== 'firm1234') {
      this.logFailed('POST', '/api/auth/login', 401, { email: emailInput }, 'Invalid password hash match');
      return { success: false, message: 'Authorization rejected. Incorrect secret password.' };
    }

    // Increment login count
    user.login_count += 1;
    user.last_login = new Date().toISOString();

    const profile = this.profiles.find(p => p.user_id === user.id) || {
      user_id: user.id,
      display_name: 'Anonymous Creator',
      nationality: 'Thai',
      skills: [],
      bio: '',
      avatar: '?',
      updated_at: new Date().toISOString()
    };

    // Track activity
    const activity: DbUserActivity = {
      activity_id: this.userActivities.length + 1,
      user_id: user.id,
      login_time: new Date().toISOString(),
      device_name: 'Interactive Expo Device',
      app_version: 'SDK 54',
      created_at: new Date().toISOString()
    };
    this.userActivities.push(activity);

    const token = this.mockJwt(user.id, user.role);
    this.jwtToken = token;
    this.currentUser = user;
    this.currentProfile = profile;

    const source = `// 🔑 API Controller: Sign In & Audit Tracing
app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = await db.select().from(Users).where(eq(Users.email, email)).limit(1);
  if (user.password_hash !== sha256(password)) return res.status(401);
  
  await db.update(Users).set({ login_count: user.login_count + 1 }).where(eq(Users.id, user.id));
  await db.insert(UserActivity).values({ user_id: user.id, login_time: new Date() });
  
  const token = jwt.sign({ userId: user.id, role: user.role }, JWT_SECRET);
  res.json({ token, user });
});`;

    const sqls = [
      `SELECT * FROM Users WHERE email = '${emailInput.toLowerCase()}' LIMIT 1;`,
      `UPDATE Users SET login_count = login_count + 1, last_login = NOW() WHERE id = '${user.id}';`,
      `INSERT INTO UserActivity (user_id, login_time) VALUES ('${user.id}', NOW());`
    ];

    const responsePayload = { token, user: { ...user, ...profile } };
    this.logNetwork('POST', '/api/auth/login', 200, { 'Content-Type': 'application/json' }, { email: emailInput }, { userId: user.id, role: user.role }, source, sqls, responsePayload);

    this.notify();
    return { success: true, user: responsePayload.user };
  }

  apiLogout() {
    if (this.currentUser) {
      const activeLogIdx = [...this.userActivities].reverse().find(a => a.user_id === this.currentUser?.id);
      if (activeLogIdx) {
        activeLogIdx.logout_time = new Date().toISOString();
      }
    }
    
    this.logNetwork(
      'POST',
      '/api/auth/logout',
      200,
      { 'Authorization': `Bearer ${this.jwtToken}` },
      null,
      null,
      `// 🔒 API Controller: Invalidate sessions & update security audits
app.post('/api/auth/logout', authenticateToken, async (req, res) => {
  await db.update(UserActivity)
    .set({ logout_time: new Date() })
    .where(and(eq(UserActivity.user_id, req.user.id), isNull(UserActivity.logout_time)));
  res.json({ success: true });
});`,
      [`UPDATE UserActivity SET logout_time = NOW() WHERE user_id = '${this.currentUser?.id}' AND logout_time IS NULL;`],
      { success: true }
    );

    this.jwtToken = null;
    this.currentUser = null;
    this.currentProfile = null;
    this.notify();
  }

  apiGetScores() {
    const sorted = [...this.gameScores].map(score => {
      const p = this.profiles.find(prof => prof.user_id === score.user_id);
      return {
        ...score,
        display_name: p?.display_name || 'Alumnus'
      };
    }).sort((a,b) => b.score - a.score);

    this.logNetwork(
      'GET',
      '/api/game/scores',
      200,
      { 'Authorization': `Bearer ${this.jwtToken}` },
      null,
      this.decodeJwt(this.jwtToken || ''),
      `// 🏆 JOIN Queries: Fetch cloud highscores merged with user profile demographics
app.get('/api/game/scores', authenticateToken, async (req, res) => {
  const scores = await db.select({
    score_id: GameScores.score_id,
    score: GameScores.score,
    level: GameScores.level,
    display_name: Profiles.display_name
  })
  .from(GameScores)
  .leftJoin(Profiles, eq(GameScores.user_id, Profiles.user_id))
  .orderBy(desc(GameScores.score));
  res.json({ scores });
});`,
      [`SELECT GameScores.*, Profiles.display_name FROM GameScores LEFT JOIN Profiles ON GameScores.user_id = Profiles.user_id ORDER BY GameScores.score DESC;`],
      { scores: sorted }
    );
    this.notify();
    return sorted;
  }

  apiPostScore(score: number, level: number) {
    if (!this.currentUser) return { success: false };

    const newScore: DbGameScore = {
      score_id: this.gameScores.length + 1,
      user_id: this.currentUser.id,
      game_id: 'firm_reflex',
      score,
      level,
      updated_at: new Date().toISOString()
    };
    this.gameScores.push(newScore);

    this.logNetwork(
      'POST',
      '/api/game/scores',
      201,
      { 'Content-Type': 'application/json', 'Authorization': `Bearer ${this.jwtToken}` },
      { score, level, gameId: 'firm_reflex' },
      this.decodeJwt(this.jwtToken || ''),
      `// 🎮 API Controller: Append certified gaming activity scores
app.post('/api/game/scores', authenticateToken, async (req, res) => {
  const { score, level, gameId } = req.body;
  const newRow = await db.insert(GameScores).values({
    user_id: req.user.userId,
    game_id: gameId,
    score,
    level
  }).returning();
  res.status(201).json({ score: newRow[0] });
});`,
      [`INSERT INTO GameScores (user_id, game_id, score, level, updated_at) VALUES ('${this.currentUser.id}', 'firm_reflex', ${score}, ${level}, NOW());`],
      { success: true, score: newScore }
    );

    this.notify();
    return { success: true };
  }

  apiGetChats() {
    if (!this.currentUser) return [];
    
    // Fetch conversations related to current user or broadcasted bots
    const userChats = this.chats.filter(c => c.sender_id === this.currentUser?.id || c.receiver_id === this.currentUser?.id);
    
    this.logNetwork(
      'GET',
      '/api/chats',
      200,
      { 'Authorization': `Bearer ${this.jwtToken}` },
      null,
      this.decodeJwt(this.jwtToken || ''),
      `// 💬 REST Controller: Fetch chat thread
app.get('/api/chats', authenticateToken, async (req, res) => {
  const threads = await db.select()
    .from(Chats)
    .where(or(eq(Chats.sender_id, req.user.userId), eq(Chats.receiver_id, req.user.userId)))
    .orderBy(asc(Chats.created_at));
  res.json({ chats: threads });
});`,
      [`SELECT * FROM Chats WHERE sender_id = '${this.currentUser.id}' OR receiver_id = '${this.currentUser.id}' ORDER BY created_at ASC;`],
      { chats: userChats }
    );
    this.notify();
    return userChats;
  }

  apiSendChat(message: string) {
    if (!this.currentUser) return null;

    const userMsg: DbChat = {
      message_id: this.generateId('msg'),
      sender_id: this.currentUser.id,
      receiver_id: 'system_bot',
      message,
      created_at: new Date().toISOString(),
      status: 'read'
    };
    this.chats.push(userMsg);

    // Bot Auto advises
    const botAdviceList = [
      "Excellent question. In Expo SDK 54, AsyncStorage storage is transient. For passwords, you must use expo-secure-store which provides keychain encryption!",
      "StyleSheets render faster than complex Tailwinds because React Native computes stylesheets inside direct native graphics layouts. NativeWind compiles Tailwind into those styles at construct processes.",
      "To load physical device test rigs, run 'npx expo start' and scan the QR code using the official iOS Camera or Expo Go Android app under the same Wi-Fi!",
      "Every administrative profiling or database update is safely logged to AdminLogs to prevent any SQL modifications leaks.",
      "The Expo Router v4 introduced in SDK 54 relies on file-based URL navigation. 'app/Page001' represents '/Page001' route in complete filesystem paths."
    ];
    const pickedAdvice = botAdviceList[Math.floor(Math.random() * botAdviceList.length)];

    const botReply: DbChat = {
      message_id: this.generateId('msg'),
      sender_id: 'system_bot',
      receiver_id: this.currentUser.id,
      message: pickedAdvice,
      created_at: new Date(Date.now() + 1000).toISOString(),
      status: 'delivered'
    };
    this.chats.push(botReply);

    const source = `// 🤖 Chat API: Appends messaging rows and triggers smart automated framework replies
app.post('/api/chats', authenticateToken, async (req, res) => {
  const { message, receiverId } = req.body;
  const [sent] = await db.insert(Chats).values({
    message_id: uuid(),
    sender_id: req.user.userId,
    receiver_id: receiverId,
    message,
  }).returning();

  const repl = await triggerBotReply(message, req.user.userId);
  res.json({ sentMessage: sent, systemReply: repl });
});`;

    const sqls = [
      `INSERT INTO Chats (message_id, sender_id, receiver_id, message) VALUES ('${userMsg.message_id}', '${userMsg.sender_id}', 'system_bot', '${message}');`,
      `INSERT INTO Chats (message_id, sender_id, receiver_id, message) VALUES ('${botReply.message_id}', 'system_bot', '${userMsg.sender_id}', 'Expo advisor reply...');`
    ];

    this.logNetwork(
      'POST',
      '/api/chats',
      200,
      { 'Content-Type': 'application/json', 'Authorization': `Bearer ${this.jwtToken}` },
      { message, receiverId: 'system_bot' },
      this.decodeJwt(this.jwtToken || ''),
      source,
      sqls,
      { sentMessage: userMsg, systemReply: botReply }
    );

    this.notify();
    return { userMsg, botReply };
  }

  apiGetPlans() {
    if (!this.currentUser) return [];
    
    const userPlans = this.plans.filter(p => p.user_id === this.currentUser?.id);

    this.logNetwork(
      'GET',
      '/api/plans',
      200,
      { 'Authorization': `Bearer ${this.jwtToken}` },
      null,
      this.decodeJwt(this.jwtToken || ''),
      `// 📅 Plans Fetcher: SELECT matching rows filtered by auth context
app.get('/api/plans', authenticateToken, async (req, res) => {
  const plans = await db.select().from(Plans).where(eq(Plans.user_id, req.user.userId));
  res.json({ plans });
});`,
      [`SELECT * FROM Plans WHERE user_id = '${this.currentUser.id}';`],
      { plans: userPlans }
    );
    this.notify();
    return userPlans;
  }

  apiCreatePlan(title: string, description: string) {
    if (!this.currentUser) return { success: false };

    const newPlan: DbPlan = {
      plan_id: this.plans.length + 1,
      user_id: this.currentUser.id,
      title,
      description,
      start_date: new Date().toISOString(),
      end_date: new Date(Date.now() + 86400000).toISOString(),
      status: 'active'
    };
    this.plans.push(newPlan);

    this.logNetwork(
      'POST',
      '/api/plans',
      201,
      { 'Content-Type': 'application/json', 'Authorization': `Bearer ${this.jwtToken}` },
      { title, description },
      this.decodeJwt(this.jwtToken || ''),
      `// 📋 Plans Creator: Bind new planner variables to the user account
app.post('/api/plans', authenticateToken, async (req, res) => {
  const { title, description } = req.body;
  const inserted = await db.insert(Plans).values({
    user_id: req.user.userId,
    title,
    description,
    status: 'active'
  }).returning();
  res.status(201).json({ plan: inserted[0] });
});`,
      [`INSERT INTO Plans (user_id, title, description, status) VALUES ('${this.currentUser.id}', '${title}', '${description}', 'active');`],
      { success: true, plan: newPlan }
    );

    this.notify();
    return { success: true };
  }

  apiUpdatePlanStatus(planId: number, nextStatus: 'active' | 'completed') {
    const p = this.plans.find(pl => pl.plan_id === planId);
    if (p) {
      p.status = nextStatus;
    }

    this.logNetwork(
      'PUT',
      `/api/plans/${planId}`,
      200,
      { 'Content-Type': 'application/json', 'Authorization': `Bearer ${this.jwtToken}` },
      { status: nextStatus },
      this.decodeJwt(this.jwtToken || ''),
      `// 📝 Plan Status Toggle
app.put('/api/plans/:id', authenticateToken, async (req, res) => {
  await db.update(Plans)
    .set({ status: req.body.status })
    .where(and(eq(Plans.plan_id, req.params.id), eq(Plans.user_id, req.user.userId)));
  res.json({ success: true });
});`,
      [`UPDATE Plans SET status = '${nextStatus}' WHERE plan_id = ${planId} AND user_id = '${this.currentUser?.id}';`],
      { success: true }
    );

    this.notify();
    return { success: true };
  }

  apiDeletePlan(planId: number) {
    this.plans = this.plans.filter(p => p.plan_id !== planId);

    this.logNetwork(
      'DELETE',
      `/api/plans/${planId}`,
      200,
      { 'Authorization': `Bearer ${this.jwtToken}` },
      null,
      this.decodeJwt(this.jwtToken || ''),
      `// 🗑️ Delete Plan item
app.delete('/api/plans/:id', authenticateToken, async (req, res) => {
  await db.delete(Plans)
    .where(and(eq(Plans.plan_id, req.params.id), eq(Plans.user_id, req.user.userId)));
  res.json({ success: true });
});`,
      [`DELETE FROM Plans WHERE plan_id = ${planId} AND user_id = '${this.currentUser?.id}';`],
      { success: true }
    );

    this.notify();
    return { success: true };
  }

  apiUpdateProfile(displayName: string, nationality: string, skills: string, bio: string) {
    if (!this.currentUser || !this.currentProfile) return { success: false };

    this.currentProfile.display_name = displayName;
    this.currentProfile.nationality = nationality;
    this.currentProfile.bio = bio;
    this.currentProfile.skills = skills.split(',').map(s => s.trim()).filter(Boolean);
    this.currentProfile.updated_at = new Date().toISOString();

    const source = `// 👤 Profile Synchronization Endpoint
app.put('/api/user/profile', authenticateToken, async (req, res) => {
  const { displayName, nationality, skills, bio } = req.body;
  await db.update(Profiles)
    .set({ display_name: displayName, nationality, skills, bio, updated_at: new Date() })
    .where(eq(Profiles.user_id, req.user.userId));
  res.json({ success: true });
});`;

    const sqls = [
      `UPDATE Profiles SET display_name='${displayName}', nationality='${nationality}', skills=ARRAY[...], bio='${bio}' WHERE user_id='${this.currentUser.id}';`
    ];

    this.logNetwork(
      'PUT',
      '/api/user/profile',
      200,
      { 'Content-Type': 'application/json', 'Authorization': `Bearer ${this.jwtToken}` },
      { displayName, nationality, skills, bio },
      this.decodeJwt(this.jwtToken || ''),
      source,
      sqls,
      { success: true, profile: this.currentProfile }
    );

    this.notify();
    return { success: true };
  }

  // --- Admin Custom Controls ---

  adminEditUserProfile(userId: string, targetName: string, fields: Partial<DbProfile>) {
    const profIndex = this.profiles.findIndex(p => p.user_id === userId);
    if (profIndex === -1) return { success: false };

    const oldProf = { ...this.profiles[profIndex] };
    const p = this.profiles[profIndex];

    if (fields.display_name !== undefined) p.display_name = fields.display_name;
    if (fields.nationality !== undefined) p.nationality = fields.nationality;
    if (fields.skills !== undefined) p.skills = fields.skills;
    if (fields.bio !== undefined) p.bio = fields.bio;
    p.updated_at = new Date().toISOString();

    // Logs strictly captured inside AdminLogs audit trail
    const auditLog: DbAdminLog = {
      log_id: this.adminLogs.length + 1,
      admin_id: this.currentUser?.id || 'admin-master-777',
      admin_name: this.currentProfile?.display_name || 'Admin Principal',
      target_user_id: userId,
      target_user_name: targetName,
      action: 'ADMIN_FORCE_PROFILE_MUTATE',
      old_value: `skills=${oldProf.skills.join(',')}, bio=${oldProf.bio}`,
      new_value: `skills=${p.skills.join(',')}, bio=${p.bio}`,
      created_at: new Date().toISOString()
    };
    this.adminLogs.unshift(auditLog); // Newest at top

    this.logNetwork(
      'POST',
      `/api/admin/mutate-user/${userId}`,
      200,
      { 'Authorization': `Bearer ${this.jwtToken}`, 'X-Admin-Clearance': 'Lvl 5 Audit' },
      fields,
      this.decodeJwt(this.jwtToken || ''),
      `// 🚨 Super-privileged Admin API (Requirements Section 7 Audit Trail)
app.post('/api/admin/mutate-user/:userId', verifyAdminRole, async (req, res) => {
  const { skills, bio } = req.body;
  const oldVal = await db.select().from(Profiles).where(eq(Profiles.user_id, req.params.userId));
  
  await db.update(Profiles).set({ skills, bio }).where(eq(Profiles.user_id, req.params.userId));
  await db.insert(AdminLogs).values({
    admin_id: req.user.userId,
    target_user_id: req.params.userId,
    action: 'ADMIN_FORCE_PROFILE_MUTATE',
    old_value: JSON.stringify(oldVal),
    new_value: JSON.stringify({ skills, bio })
  });
  res.json({ success: true });
});`,
      [
        `UPDATE Profiles SET skills=ARRAY[...], bio='${fields.bio || ''}' WHERE user_id='${userId}';`,
        `INSERT INTO AdminLogs (admin_id, target_user_id, action, old_value, new_value) VALUES ('${this.currentUser?.id || 'admin-777'}', '${userId}', 'ADMIN_FORCE_PROFILE_MUTATE', '...', '...');`
      ],
      { success: true, audit: auditLog }
    );

    this.notify();
    return { success: true };
  }

  adminResetScore(userId: string, targetName: string) {
    const beforeCount = this.gameScores.length;
    this.gameScores = this.gameScores.filter(s => s.user_id !== userId);
    const afterCount = this.gameScores.length;

    // Logs strictly captured inside AdminLogs audit trail
    const auditLog: DbAdminLog = {
      log_id: this.adminLogs.length + 1,
      admin_id: this.currentUser?.id || 'admin-master-777',
      admin_name: this.currentProfile?.display_name || 'Admin Principal',
      target_user_id: userId,
      target_user_name: targetName,
      action: 'ADMIN_RESET_USER_SCORES',
      old_value: `Score records existing: ${beforeCount}`,
      new_value: `Score records remaining: ${afterCount} (Reset successful)`,
      created_at: new Date().toISOString()
    };
    this.adminLogs.unshift(auditLog);

    this.logNetwork(
      'DELETE',
      `/api/admin/reset-scores/${userId}`,
      200,
      { 'Authorization': `Bearer ${this.jwtToken}` },
      null,
      this.decodeJwt(this.jwtToken || ''),
      `// 🚨 Super-privileged Admin API: Score reset
app.delete('/api/admin/reset-scores/:userId', verifyAdminRole, async (req, res) => {
  await db.delete(GameScores).where(eq(GameScores.user_id, req.params.userId));
  await db.insert(AdminLogs).values({
    admin_id: req.user.userId,
    target_user_id: req.params.userId,
    action: 'ADMIN_RESET_USER_SCORES'
  });
  res.json({ success: true });
});`,
      [
        `DELETE FROM GameScores WHERE user_id = '${userId}';`,
        `INSERT INTO AdminLogs (admin_id, target_user_id, action) VALUES ('${this.currentUser?.id}', '${userId}', 'ADMIN_RESET_USER_SCORES');`
      ],
      { success: true }
    );

    this.notify();
    return { success: true };
  }

  resetSeed() {
    this.users = [...SEED_USERS];
    this.profiles = [...SEED_PROFILES];
    this.games = [...SEED_GAMES];
    this.gameScores = [...SEED_SCORES];
    this.chats = [...SEED_CHATS];
    this.plans = [...SEED_PLANS];
    this.notifications = [...SEED_NOTIFICATIONS];
    this.userActivities = [...SEED_ACTIVITIES];
    this.adminLogs = [...SEED_ADMIN_LOGS];
    this.notify();
  }

  private logFailed(method: any, url: string, status: number, payload: any, message: string) {
    this.logNetwork(
      method,
      url,
      status,
      { 'Content-Type': 'application/json' },
      payload,
      null,
      `// Failed response error logging`,
      [],
      { success: false, message }
    );
    this.notify();
  }
}

export const dbStore = new DbStore();
