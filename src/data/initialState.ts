/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Schema Types matching database definition
export interface DbUser {
  id: string;
  email: string;
  password_hash: string;
  role: 'user' | 'admin';
  created_at: string;
  last_login: string;
  login_count: number;
}

export interface DbProfile {
  user_id: string;
  display_name: string;
  nationality: string;
  skills: string[];
  bio: string;
  avatar: string;
  updated_at: string;
}

export interface DbGame {
  game_id: string;
  game_name: string;
  description: string;
}

export interface DbGameScore {
  score_id: number;
  user_id: string;
  display_name?: string; // Loaded join
  game_id: string;
  score: number;
  level: number;
  updated_at: string;
}

export interface DbChat {
  message_id: string;
  sender_id: string;
  receiver_id: string;
  message: string;
  created_at: string;
  status: 'sent' | 'delivered' | 'read';
}

export interface DbPlan {
  plan_id: number;
  user_id: string;
  title: string;
  description: string;
  start_date: string;
  end_date: string;
  status: 'active' | 'completed';
}

export interface DbNotification {
  notification_id: number;
  user_id: string;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

export interface DbUserActivity {
  activity_id: number;
  user_id: string;
  display_name?: string;
  login_time: string;
  logout_time?: string;
  device_name: string;
  app_version: string;
  created_at: string;
}

export interface DbAdminLog {
  log_id: number;
  admin_id: string;
  admin_name?: string;
  target_user_id: string;
  target_user_name?: string;
  action: string;
  old_value: string;
  new_value: string;
  created_at: string;
}

// Preloaded Seed Data representing a fully operational production state
export const SEED_USERS: DbUser[] = [
  {
    id: "user-firm-001",
    email: "firm@gmail.com",
    password_hash: "sha256_ZmlybTEyMzQ=", // Base64 representation of mock password hash
    role: "user",
    created_at: "2026-06-01T09:00:00-07:00",
    last_login: "2026-06-22T06:10:00-07:00",
    login_count: 14
  },
  {
    id: "user-alex-002",
    email: "alex.pro@corp.com",
    password_hash: "sha256_YWxleHBhc3M=",
    role: "user",
    created_at: "2026-06-12T14:30:00-07:00",
    last_login: "2026-06-20T11:22:00-07:00",
    login_count: 8
  },
  {
    id: "admin-master-777",
    email: "firmnavakoon2548@gmail.com", // Matches the actual user email
    password_hash: "sha256_YWRtaW43Nzc=",
    role: "admin",
    created_at: "2026-05-15T08:00:00-07:00",
    last_login: "2026-06-22T06:19:57-07:00",
    login_count: 42
  }
];

export const SEED_PROFILES: DbProfile[] = [
  {
    user_id: "user-firm-001",
    display_name: "Firm Navakoon",
    nationality: "Thai",
    skills: ["React Native", "Expo Go", "Tailwind CSS", "TypeScript"],
    bio: "Passionate mobile software architect exploring Expo SDK 54 features. Working on high performance full-stack mobile systems.",
    avatar: "A",
    updated_at: "2026-06-22T06:12:00-07:00"
  },
  {
    user_id: "user-alex-002",
    display_name: "Alex Johnson",
    nationality: "American",
    skills: ["Node.js", "Drizzle ORM", "PostgreSQL", "Next.js"],
    bio: "Senior backend developer focused on relational databasing pipelines and API security audits.",
    avatar: "B",
    updated_at: "2026-06-21T09:00:00-07:00"
  },
  {
    user_id: "admin-master-777",
    display_name: "Admin Principal",
    nationality: "Singaporean",
    skills: ["System Security", "Server Operations", "Cloud Run", "Firebase Auth"],
    bio: "Master supervisor responsible for backend security logs audits, system logs, and general user role management.",
    avatar: "P",
    updated_at: "2026-06-22T06:19:57-07:00"
  }
];

export const SEED_GAMES: DbGame[] = [
  {
    game_id: "firm_reflex",
    game_name: "Reflex Node Arena",
    description: "Rapid reflex target speed tap game to verify device frames render latency."
  },
  {
    game_id: "pong",
    game_name: "PONG Arena Matcher",
    description: "Classic retro paddles arcade match-making."
  },
  {
    game_id: "sudoku",
    game_name: "SUDOKU Brain Training",
    description: "Interactive logic numerical board grid."
  }
];

export const SEED_SCORES: DbGameScore[] = [
  {
    score_id: 1,
    user_id: "user-firm-001",
    game_id: "firm_reflex",
    score: 2840,
    level: 3,
    updated_at: "2026-06-18T16:40:00-07:00"
  },
  {
    score_id: 2,
    user_id: "user-alex-002",
    game_id: "firm_reflex",
    score: 1950,
    level: 2,
    updated_at: "2026-06-19T21:10:00-07:00"
  }
];

export const SEED_CHATS: DbChat[] = [
  {
    message_id: "msg-001",
    sender_id: "system_bot",
    receiver_id: "user-firm-001",
    message: "Sawadee-krub! Welcome to the Expo Go SDK 54 Study Lab. I am here to help you audit the architecture. Ask me any question!",
    created_at: "2026-06-22T05:00:00-07:00",
    status: "read"
  },
  {
    message_id: "msg-002",
    sender_id: "user-firm-001",
    receiver_id: "system_bot",
    message: "Hello, Architect Bot! How do I implement AsyncStorage caching inside Page001?",
    created_at: "2026-06-22T05:15:00-07:00",
    status: "read"
  },
  {
    message_id: "msg-003",
    sender_id: "system_bot",
    receiver_id: "user-firm-001",
    message: "Inside Page001, you load 'userToken' as soon as the component mounts using AsyncStorage.getItem('userToken'). If it exists, route immediately to '/Page003', else show login('/Page002')!",
    created_at: "2026-06-22T05:16:00-07:00",
    status: "read"
  }
];

export const SEED_PLANS: DbPlan[] = [
  {
    plan_id: 1,
    user_id: "user-firm-001",
    title: "Verify SDK 54 Native Elements",
    description: "Launch in simulator on Expo Go. Review StyleSheet rendering performance.",
    start_date: "2026-06-22T08:00:00-07:00",
    end_date: "2026-06-22T10:00:00-07:00",
    status: "completed"
  },
  {
    plan_id: 2,
    user_id: "user-firm-001",
    title: "Configure JWT Token Header Proxy",
    description: "Prepare Bearer token validation middleware inside user, game, plans APIs.",
    start_date: "2026-06-23T09:00:00-07:00",
    end_date: "2026-06-23T12:00:00-07:00",
    status: "active"
  }
];

export const SEED_NOTIFICATIONS: DbNotification[] = [
  {
    notification_id: 1,
    user_id: "user-firm-001",
    title: "Architect-Bot Review Sent",
    message: "Check Chat Zone to review the custom response recommendations on mobile stylesheet limits.",
    is_read: false,
    created_at: "2026-06-22T06:15:00-07:00"
  },
  {
    notification_id: 2,
    user_id: "user-firm-001",
    title: "System Update Complete",
    message: "Expo Go build updated smoothly to version SDK 54.0.4. All dependencies ready.",
    is_read: true,
    created_at: "2026-06-21T00:00:00-07:00"
  }
];

export const SEED_ACTIVITIES: DbUserActivity[] = [
  {
    activity_id: 1,
    user_id: "user-firm-001",
    login_time: "2026-06-21T08:45:00-07:00",
    logout_time: "2026-06-21T11:30:00-07:00",
    device_name: "iPhone 15 Pro Max",
    app_version: "SDK 54",
    created_at: "2026-06-21T08:45:00-07:00"
  },
  {
    activity_id: 2,
    user_id: "user-firm-001",
    login_time: "2026-06-22T06:10:00-07:00",
    device_name: "Expo Go iOS Emulator",
    app_version: "SDK 54",
    created_at: "2026-06-22T06:10:00-07:00"
  }
];

export const SEED_ADMIN_LOGS: DbAdminLog[] = [
  {
    log_id: 1,
    admin_id: "admin-master-777",
    target_user_id: "user-firm-001",
    action: "update_profile_permissions",
    old_value: "role=user, is_verified=false",
    new_value: "role=user, is_verified=true",
    created_at: "2026-06-20T10:00:00-07:00"
  },
  {
    log_id: 2,
    admin_id: "admin-master-777",
    target_user_id: "user-alex-002",
    action: "refresh_database_schema",
    old_value: "drizzle_schema_v1.0.0",
    new_value: "drizzle_schema_v1.0.2_sdk54",
    created_at: "2026-06-21T15:00:00-07:00"
  }
];
