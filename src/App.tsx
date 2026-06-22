/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Smartphone,
  Layers,
  Database,
  Activity,
  ShieldAlert,
  Sparkles,
  LogOut,
  Sun,
  Moon,
  Send,
  Plus,
  Trash2,
  CheckCircle,
  Circle,
  History,
  Settings,
  Terminal,
  User,
  Gamepad2,
  MessageSquare,
  Calendar,
  ChevronRight,
  Download,
  Code2,
  Info,
  Lock,
  RefreshCw,
  Search,
  Eye,
  FileCode,
  HelpCircle
} from 'lucide-react';
import { dbStore, NetworkLog } from './data/dbStore';
import { EXPO_MOCK_CODE, CodeFile } from './data/mockCode';

// Setup Tailwind 4 color theme definitions
export default function App() {
  const [dbState, setDbState] = useState({ ...dbStore });
  const [activeTab, setActiveTab] = useState<'blueprint' | 'lab' | 'db' | 'api' | 'admin' | 'gemini' | 'sqlite'>('blueprint');
  
  // Emulator State
  const [emulatorScreen, setEmulatorScreen] = useState<'Page001' | 'Page002' | 'Page003' | 'Page004' | 'Page005' | 'Page006' | 'Page007'>('Page001');
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [viewMode, setViewMode] = useState<'skin' | 'source'>('skin');

  // Page001 Splash Simulated state
  const [splashLoadingText, setSplashLoadingText] = useState('Initializing Systems...');
  const [splashStep, setSplashStep] = useState(0);

  // Page002 Auth Form state
  const [authEmail, setAuthEmail] = useState('');
  const [authPass, setAuthPass] = useState('');
  const [authName, setAuthName] = useState('');
  const [authNationality, setAuthNationality] = useState('Thai');
  const [authSkills, setAuthSkills] = useState('React Native, TypeScript');
  const [authIsRegisterForm, setAuthIsRegisterForm] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);

  // Page004 Game state
  const [gameScore, setGameScore] = useState(0);
  const [gameLevel, setGameLevel] = useState(1);
  const [gameSaving, setGameSaving] = useState(false);
  const [activeTargetPos, setActiveTargetPos] = useState({ top: '40%', left: '45%' });

  // Page005 Chat state
  const [chatInput, setChatInput] = useState('');
  const [chatSending, setChatSending] = useState(false);

  // Page006 Plans state
  const [planTitle, setPlanTitle] = useState('');
  const [planDesc, setPlanDesc] = useState('');
  const [planSubmitting, setPlanSubmitting] = useState(false);

  // Page007 Profile state
  const [profName, setProfName] = useState('');
  const [profNationality, setProfNationality] = useState('');
  const [profSkills, setProfSkills] = useState('');
  const [profBio, setProfBio] = useState('');
  const [profileSaving, setProfileSaving] = useState(false);
  const [oldSecPass, setOldSecPass] = useState('');
  const [newSecPass, setNewSecPass] = useState('');

  // Blueprint / Code Browser State
  const [selectedFile, setSelectedFile] = useState<CodeFile>(EXPO_MOCK_CODE[0]);
  const [searchQuery, setSearchQuery] = useState('');

  // Component Lab State
  const [labSelectedComponent, setLabSelectedComponent] = useState<string>('Firm001');
  const [labHeading, setLabHeading] = useState('Ready for Action');
  const [labSubtext, setLabSubtext] = useState('Connected to WiFi simulator');
  const [labScore, setLabScore] = useState(1250);
  const [labLevel, setLabLevel] = useState(2);
  const [labStatus, setLabStatus] = useState<'active' | 'completed'>('active');

  // DB Table Explorer state
  const [selectedTable, setSelectedTable] = useState<'users' | 'profiles' | 'games' | 'gameScores' | 'chats' | 'plans' | 'notifications' | 'userActivities' | 'adminLogs'>('users');
  const [dbSearch, setDbSearch] = useState('');

  // SQLite Workbench & Diagram states
  const [sqliteQuery, setSqliteQuery] = useState<string>('SELECT * FROM users LIMIT 3;');
  const [sqliteResult, setSqliteResult] = useState<{ columns: string[], rows: any[], error: string | null, affectedRows?: number } | null>(null);
  const [hoveredSchemaTable, setHoveredSchemaTable] = useState<string | null>(null);

  // Traded API Inspector State
  const [selectedRequestLog, setSelectedRequestLog] = useState<NetworkLog | null>(null);

  // Admin mutated panel state
  const [adminSelectedUserId, setAdminSelectedUserId] = useState<string>('user-firm-001');
  const [adminSkillsInput, setAdminSkillsInput] = useState('React Native, Expo Go, Tailwind');
  const [adminBioInput, setAdminBioInput] = useState('Administrator updated student traits.');

  // Gemini expert state
  const [geminiPrompt, setGeminiPrompt] = useState('Explain how Expo Router routes Page001 through Page007 file-based routing?');
  const [geminiResponse, setGeminiResponse] = useState('');
  const [geminiLoading, setGeminiLoading] = useState(false);
  const [geminiError, setGeminiError] = useState('');

  // Sound / Pulse indicator
  const [soundPulse, setSoundPulse] = useState(false);

  // Sync Store to Component state on register
  useEffect(() => {
    const unsubscribe = dbStore.subscribe(() => {
      setDbState({ ...dbStore });
    });
    return () => unsubscribe();
  }, []);

  // Sync profile details when logged in user shifts
  useEffect(() => {
    if (dbState.currentUser) {
      setProfName(dbState.currentProfile?.display_name || '');
      setProfNationality(dbState.currentProfile?.nationality || '');
      setProfSkills(dbState.currentProfile?.skills?.join(', ') || '');
      setProfBio(dbState.currentProfile?.bio || '');
    }
  }, [dbState.currentUser, dbState.currentProfile]);

  // Splash screen progress simulation
  useEffect(() => {
    if (emulatorScreen === 'Page001') {
      setSplashStep(0);
      setSplashLoadingText('Initializing CPU framework...');
      const timers = [
        setTimeout(() => {
          setSplashStep(1);
          setSplashLoadingText('Verifying security parameters...');
        }, 1000),
        setTimeout(() => {
          setSplashStep(2);
          setSplashLoadingText('Loading offline variables context...');
        }, 2000),
        setTimeout(() => {
          // Token verification simulation
          if (dbState.currentUser) {
            setEmulatorScreen('Page003'); // Authenticated -> Dashboard
          } else {
            setEmulatorScreen('Page002'); // Guest -> Auth
          }
        }, 3200)
      ];
      return () => timers.forEach(clearTimeout);
    }
  }, [emulatorScreen]);

  // Audio / pulse feed on network requests
  useEffect(() => {
    if (dbState.networkLogs.length > 0) {
      setSoundPulse(true);
      const timer = setTimeout(() => setSoundPulse(false), 500);
      return () => clearTimeout(timer);
    }
  }, [dbState.networkLogs]);

  // Action helpers
  const handlePageChange = (page: typeof emulatorScreen) => {
    setEmulatorScreen(page);
    setViewMode('skin');
    
    // Find the matching code file inside EXPO_MOCK_CODE
    const fileName = `app/${page}.tsx`;
    const foundCodeFile = EXPO_MOCK_CODE.find(f => f.name === fileName);
    if (foundCodeFile) {
      setSelectedFile(foundCodeFile);
    }
  };

  const executeManualSplashRestart = () => {
    handlePageChange('Page001');
  };

  const handleGameTap = () => {
    const added = Math.floor(Math.random() * 80) + 30;
    setGameScore(gameScore + added);
    
    // Random target relocate
    const top = Math.floor(Math.random() * 60) + 15 + '%';
    const left = Math.floor(Math.random() * 70) + 12 + '%';
    setActiveTargetPos({ top, left });

    if (gameScore + added > gameLevel * 1000) {
      setGameLevel(gameLevel + 1);
    }
  };

  const handleScoreSyncCommit = async () => {
    setGameSaving(true);
    await new Promise(r => setTimeout(r, 600));
    dbStore.apiPostScore(gameScore, gameLevel);
    setGameScore(0);
    setGameLevel(1);
    setGameSaving(false);
    alert('Highscore synced successfully to cloud SQL DB!');
  };

  const handleChatSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!chatInput.trim()) return;

    const currentMsg = chatInput;
    setChatInput('');
    setChatSending(true);

    await new Promise(r => setTimeout(r, 400));
    dbStore.apiSendChat(currentMsg);
    setChatSending(false);
  };

  const handleCreatePlanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!planTitle.trim()) return;

    setPlanSubmitting(true);
    await new Promise(r => setTimeout(r, 400));
    dbStore.apiCreatePlan(planTitle, planDesc);
    setPlanTitle('');
    setPlanDesc('');
    setPlanSubmitting(false);
  };

  const handleModifyProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profName.trim()) return;

    setProfileSaving(true);
    await new Promise(r => setTimeout(r, 500));
    dbStore.apiUpdateProfile(profName, profNationality, profSkills, profBio);
    setProfileSaving(false);
    alert('Profile successfully synchronized with Profiles relation tables!');
  };

  // Change password simulation
  const handleSecPassChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!oldSecPass || !newSecPass) {
      alert('Password parameters incompleteness.');
      return;
    }
    // API trigger simulation
    dbStore.jwtToken && dbStore.logNetwork(
      'POST',
      '/api/user/change-password',
      200,
      { 'Authorization': `Bearer ${dbStore.jwtToken}`, 'Content-Type': 'application/json' },
      { oldSecPass, newSecPass },
      { userId: dbStore.currentUser?.id, role: dbStore.currentUser?.role },
      `// Secure SHA-256 Hashing and Password Rotation
app.post('/api/user/change-password', authenticateToken, async (req, res) => {
  const { oldPassword, newPassword } = req.body;
  const user = await db.select().from(Users).where(eq(Users.id, req.user.userId));
  if (user.password_hash !== sha256(oldPassword)) return res.status(401);
  
  await db.update(Users).set({ password_hash: sha256(newPassword) }).where(eq(Users.id, user.id));
  res.json({ success: true });
});`,
      [`UPDATE Users SET password_hash = 'sha256_${btoa(newSecPass)}' WHERE id = '${dbStore.currentUser?.id}';`],
      { success: true }
    );
    setOldSecPass('');
    setNewSecPass('');
    alert('Secured password hash transitioned in database Users table.');
  };

  // Login handler
  const executeLogin = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!authEmail || !authPass) return;
    setAuthLoading(true);
    await new Promise(r => setTimeout(r, 850));
    const res = dbStore.apiLogin(authEmail, authPass);
    setAuthLoading(false);
    if (res.success) {
      setEmulatorScreen('Page003');
    } else {
      alert(res.message);
    }
  };

  // Register Handler
  const executeRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail || !authPass || !authName) return;
    setAuthLoading(true);
    await new Promise(r => setTimeout(r, 900));
    const res = dbStore.apiRegister({
      email: authEmail,
      password: authPass,
      displayName: authName,
      nationality: authNationality,
      skills: authSkills
    });
    setAuthLoading(false);
    if (res.success) {
      setEmulatorScreen('Page003');
    } else {
      alert(res.message);
    }
  };

  // Admin save mutate user
  const adminSaveMutate = () => {
    const profObj = dbStore.profiles.find(p => p.user_id === adminSelectedUserId);
    if (!profObj) return;
    const skillsList = adminSkillsInput.split(',').map((s: string) => s.trim()).filter(Boolean);
    dbStore.adminEditUserProfile(adminSelectedUserId, profObj.display_name, { skills: skillsList, bio: adminBioInput });
    alert('Student profile forced mutating registered. Admin audit log added.');
  };

  const adminRunScoreReset = () => {
    const profObj = dbStore.profiles.find(p => p.user_id === adminSelectedUserId);
    if (!profObj) return;
    if (confirm(`Reset and drop all highscores for ${profObj.display_name}?`)) {
      dbStore.adminResetScore(adminSelectedUserId, profObj.display_name);
      alert('Scores truncated. Admin audit log generated.');
    }
  };

  // --- Internal SQLite Simulation Parser & Execution Grid Engine ---
  const parseAndExecuteSQL = (query: string) => {
    const sql = query.trim().replace(/;+$/, '');
    const lowerSql = sql.toLowerCase();
    
    // Table Case-insensitive reference mapping
    const tableMapping: Record<string, string> = {
      users: 'users',
      profiles: 'profiles',
      games: 'games',
      gamescores: 'gameScores',
      game_scores: 'gameScores',
      chats: 'chats',
      plans: 'plans',
      notifications: 'notifications',
      useractivities: 'userActivities',
      user_activities: 'userActivities',
      adminlogs: 'adminLogs',
      admin_logs: 'adminLogs'
    };

    if (lowerSql.startsWith('select')) {
      // Find FROM position
      const fromIndex = lowerSql.indexOf(' from ');
      if (fromIndex === -1) {
        throw new Error("Syntax Error: Missing FROM keyword in SELECT query");
      }
      
      const fieldsStr = sql.substring(6, fromIndex).trim();
      let remainder = sql.substring(fromIndex + 6).trim();
      let remainderLower = remainder.toLowerCase();
      
      // Analyze JOIN clause
      let joinTable = '';
      let joinOnLeft = '';
      let joinOnRight = '';
      const joinIdx = remainderLower.indexOf(' join ');
      
      if (joinIdx !== -1) {
        const joinStr = remainder.substring(joinIdx + 6).trim();
        const onIdx = joinStr.toLowerCase().indexOf(' on ');
        if (onIdx === -1) {
          throw new Error("Syntax Error: Expected ON constraint after JOIN");
        }
        joinTable = joinStr.substring(0, onIdx).trim();
        let onCond = joinStr.substring(onIdx + 4).trim();
        
        const terminators = [' where ', ' order ', ' limit '];
        let firstTermIdx = -1;
        for (const term of terminators) {
          const idx = onCond.toLowerCase().indexOf(term);
          if (idx !== -1 && (firstTermIdx === -1 || idx < firstTermIdx)) {
            firstTermIdx = idx;
          }
        }
        if (firstTermIdx !== -1) {
          onCond = onCond.substring(0, firstTermIdx).trim();
        }
        
        const onParts = onCond.split('=');
        if (onParts.length !== 2) {
          throw new Error("Syntax Error: Expected col1 = col2 inside JOIN ON constraint");
        }
        joinOnLeft = onParts[0].trim();
        joinOnRight = onParts[1].trim();
        
        if (firstTermIdx !== -1) {
          remainder = remainder.substring(joinIdx + 6 + onIdx + 4 + firstTermIdx).trim();
          remainderLower = remainder.toLowerCase();
        } else {
          remainder = '';
          remainderLower = '';
        }
      }
      
      // Filter Main Table name
      let mainTable = '';
      if (joinIdx !== -1 && !remainderLower) {
        // Main table is just content before join
        mainTable = sql.substring(fromIndex + 6, fromIndex + 6 + joinIdx).trim();
      } else {
        const terminators = [' where ', ' order ', ' limit '];
        let firstTermIdx = -1;
        for (const term of terminators) {
          const idx = remainderLower.indexOf(term);
          if (idx !== -1 && (firstTermIdx === -1 || idx < firstTermIdx)) {
            firstTermIdx = idx;
          }
        }
        if (firstTermIdx !== -1) {
          mainTable = remainder.substring(0, firstTermIdx).trim();
          remainder = remainder.substring(firstTermIdx).trim();
          remainderLower = remainder.toLowerCase();
        } else {
          mainTable = remainder.trim();
          remainder = '';
          remainderLower = '';
        }
      }
      
      const mappedMainKey = tableMapping[mainTable.toLowerCase()];
      if (!mappedMainKey) {
        throw new Error(`Select Error: SQLite Table "${mainTable}" not found in relation catalog.`);
      }
      
      let dataset = JSON.parse(JSON.stringify(dbStore[mappedMainKey as keyof typeof dbStore] || [])) as any[];
      
      // Perform JOIN cross merge if specified
      if (joinTable) {
        const mappedJoinKey = tableMapping[joinTable.toLowerCase()];
        if (!mappedJoinKey) {
          throw new Error(`Select JOIN Error: Table "${joinTable}" not found.`);
        }
        const joinDataset = JSON.parse(JSON.stringify(dbStore[mappedJoinKey as keyof typeof dbStore] || [])) as any[];
        
        const merged: any[] = [];
        for (const leftRow of dataset) {
          const leftCol = joinOnLeft.includes('.') ? joinOnLeft.split('.')[1] : joinOnLeft;
          const leftVal = leftRow[leftCol];
          
          for (const rightRow of joinDataset) {
            const rightCol = joinOnRight.includes('.') ? joinOnRight.split('.')[1] : joinOnRight;
            const rightVal = rightRow[rightCol];
            
            if (leftVal !== undefined && rightVal !== undefined && String(leftVal) === String(rightVal)) {
              const rowCopy: any = {};
              // Add native fields and prefixed fields
              Object.keys(leftRow).forEach(k => {
                rowCopy[k] = leftRow[k];
                rowCopy[`${mainTable}.${k}`] = leftRow[k];
              });
              Object.keys(rightRow).forEach(k => {
                rowCopy[k] = rightRow[k];
                rowCopy[`${joinTable}.${k}`] = rightRow[k];
              });
              merged.push(rowCopy);
            }
          }
        }
        dataset = merged;
      }
      
      // Parse WHERE matching Constraint
      let whereClause = '';
      const whereIdx = remainderLower.indexOf('where ');
      if (whereIdx !== -1) {
        let clauseEnd = remainder.substring(whereIdx + 6).trim();
        const terminators = [' order ', ' limit '];
        let firstTermIdx = -1;
        for (const term of terminators) {
          const idx = clauseEnd.toLowerCase().indexOf(term);
          if (idx !== -1 && (firstTermIdx === -1 || idx < firstTermIdx)) {
            firstTermIdx = idx;
          }
        }
        if (firstTermIdx !== -1) {
          whereClause = clauseEnd.substring(0, firstTermIdx).trim();
          remainder = clauseEnd.substring(firstTermIdx).trim();
          remainderLower = remainder.toLowerCase();
        } else {
          whereClause = clauseEnd.trim();
          remainder = '';
          remainderLower = '';
        }
      }
      
      // Filter dataset by WHERE condition
      if (whereClause) {
        const operators = ['!=', '<>', '>=', '<=', '=', '>', '<', ' like '];
        let matchedOp = '';
        let opIdx = -1;
        for (const op of operators) {
          const idx = whereClause.toLowerCase().indexOf(op);
          if (idx !== -1) {
            matchedOp = op;
            opIdx = idx;
            break;
          }
        }
        
        if (opIdx !== -1) {
          const col = whereClause.substring(0, opIdx).trim();
          let valStr = whereClause.substring(opIdx + matchedOp.length).trim();
          if ((valStr.startsWith("'") && valStr.endsWith("'")) || (valStr.startsWith('"') && valStr.endsWith('"'))) {
            valStr = valStr.substring(1, valStr.length - 1);
          }
          
          dataset = dataset.filter(row => {
            const colAttr = col.includes('.') ? col.split('.')[1] : col;
            const cellVal = row[col] !== undefined ? row[col] : row[colAttr];
            if (cellVal === undefined) return false;
            
            const cellStrVal = String(cellVal).toLowerCase();
            const compareVal = valStr.toLowerCase();
            
            switch (matchedOp.toLowerCase()) {
              case '=':
                return String(cellVal) === valStr;
              case '!=':
              case '<>':
                return String(cellVal) !== valStr;
              case '>':
                return Number(cellVal) > Number(valStr);
              case '<':
                return Number(cellVal) < Number(valStr);
              case '>=':
                return Number(cellVal) >= Number(valStr);
              case '<=':
                return Number(cellVal) <= Number(valStr);
              case ' like ':
                const pattern = compareVal.replace(/%/g, '.*');
                return new RegExp(`^${pattern}$`).test(cellStrVal);
              default:
                return false;
            }
          });
        }
      }
      
      // Parse ORDER BY sorting
      let orderCol = '';
      let orderDir: 'asc' | 'desc' = 'asc';
      const orderIdx = remainderLower.indexOf('order by ');
      if (orderIdx !== -1) {
        let orderEnd = remainder.substring(orderIdx + 9).trim();
        const limitIdx = orderEnd.toLowerCase().indexOf(' limit ');
        if (limitIdx !== -1) {
          orderEnd = orderEnd.substring(0, limitIdx).trim();
        }
        const orderParts = orderEnd.split(/\s+/);
        orderCol = orderParts[0].trim();
        if (orderParts[1] && orderParts[1].toLowerCase() === 'desc') {
          orderDir = 'desc';
        }
      }
      
      if (orderCol) {
        const colAttr = orderCol.includes('.') ? orderCol.split('.')[1] : orderCol;
        dataset.sort((a, b) => {
          const valA = a[orderCol] !== undefined ? a[orderCol] : a[colAttr];
          const valB = b[orderCol] !== undefined ? b[orderCol] : b[colAttr];
          if (valA === undefined || valB === undefined) return 0;
          
          if (typeof valA === 'number' && typeof valB === 'number') {
            return orderDir === 'asc' ? valA - valB : valB - valA;
          }
          return orderDir === 'asc'
            ? String(valA).localeCompare(String(valB))
            : String(valB).localeCompare(String(valA));
        });
      }
      
      // Parse LIMIT count
      let limitNum = -1;
      const limitIdx = remainderLower.indexOf('limit ');
      if (limitIdx !== -1) {
        const limitStr = remainder.substring(limitIdx + 6).trim();
        limitNum = parseInt(limitStr, 10);
      }
      
      if (limitNum > 0) {
        dataset = dataset.slice(0, limitNum);
      }
      
      // Collect final columns list
      let selectColumns: string[] = [];
      if (fieldsStr === '*') {
        if (dataset.length > 0) {
          selectColumns = Object.keys(dataset[0]).filter(k => !k.includes('.'));
        } else {
          // Schema Columns default lists
          const dict: Record<string, string[]> = {
            users: ['id', 'email', 'role', 'login_count', 'created_at', 'last_login'],
            profiles: ['user_id', 'display_name', 'nationality', 'skills', 'bio', 'avatar', 'updated_at'],
            games: ['game_id', 'game_name', 'description'],
            gameScores: ['score_id', 'user_id', 'game_id', 'score', 'level', 'updated_at'],
            chats: ['message_id', 'sender_id', 'receiver_id', 'message', 'created_at', 'status'],
            plans: ['plan_id', 'user_id', 'title', 'description', 'start_date', 'end_date', 'status'],
            notifications: ['notification_id', 'user_id', 'title', 'message', 'is_read', 'created_at'],
            userActivities: ['activity_id', 'user_id', 'login_time', 'logout_time', 'device_name', 'app_version', 'created_at'],
            adminLogs: ['log_id', 'admin_id', 'target_user_id', 'action', 'old_value', 'new_value', 'created_at']
          };
          selectColumns = dict[mappedMainKey] || [];
        }
      } else {
        selectColumns = fieldsStr.split(',').map(f => f.trim());
      }
      
      // Map final columns selection values
      const finalRows = dataset.map(item => {
        const rowObj: Record<string, any> = {};
        selectColumns.forEach(c => {
          const colAttr = c.includes('.') ? c.split('.')[1] : c;
          rowObj[c] = item[c] !== undefined ? item[c] : item[colAttr];
        });
        return rowObj;
      });
      
      return {
        columns: selectColumns,
        rows: finalRows,
        error: null
      };
    }
    
    // UPDATE
    if (lowerSql.startsWith('update')) {
      const parts = sql.split(/\s+/);
      const tableName = parts[1];
      const mappedKey = tableMapping[tableName?.toLowerCase()];
      if (!mappedKey) {
        throw new Error(`Execution Error: Table "${tableName}" does not exist in SQLite catalog.`);
      }
      
      if (mappedKey === 'games') {
        throw new Error("Mutation Error: 'games' table is a read-only metadata system catalog.");
      }
      
      const setIdx = lowerSql.indexOf(' set ');
      if (setIdx === -1) {
        throw new Error("Syntax Error: Missing SET keyword in UPDATE query");
      }
      
      let setAndWhere = sql.substring(setIdx + 5).trim();
      let setAndWhereLower = setAndWhere.toLowerCase();
      
      let setClause = setAndWhere;
      let whereClause = '';
      
      const whereIdx = setAndWhereLower.indexOf(' where ');
      if (whereIdx !== -1) {
        setClause = setAndWhere.substring(0, whereIdx).trim();
        whereClause = setAndWhere.substring(whereIdx + 7).trim();
      }
      
      const setPairs = setClause.split(',');
      const updates: Record<string, any> = {};
      for (const pair of setPairs) {
        const eqIdx = pair.indexOf('=');
        if (eqIdx === -1) {
          throw new Error("Syntax Error: Expected col=val attributes in UPDATE SET");
        }
        const col = pair.substring(0, eqIdx).trim();
        let val = pair.substring(eqIdx + 1).trim();
        if ((val.startsWith("'") && val.endsWith("'")) || (val.startsWith('"') && val.endsWith('"'))) {
          val = val.substring(1, val.length - 1);
        }
        updates[col] = val;
      }
      
      const targetDataset = dbStore[mappedKey as keyof typeof dbStore] as any[];
      let affectedCount = 0;
      
      targetDataset.forEach(row => {
        let isMatch = true;
        if (whereClause) {
          const operators = ['!=', '<>', '>=', '<=', '=', '>', '<', ' like '];
          let matchedOp = '';
          let opIdx = -1;
          for (const op of operators) {
            const idx = whereClause.toLowerCase().indexOf(op);
            if (idx !== -1) {
              matchedOp = op;
              opIdx = idx;
              break;
            }
          }
          
          if (opIdx !== -1) {
            const col = whereClause.substring(0, opIdx).trim();
            let valStr = whereClause.substring(opIdx + matchedOp.length).trim();
            if ((valStr.startsWith("'") && valStr.endsWith("'")) || (valStr.startsWith('"') && valStr.endsWith('"'))) {
              valStr = valStr.substring(1, valStr.length - 1);
            }
            
            const cellVal = row[col];
            const cellValStr = String(cellVal).toLowerCase();
            const valLower = valStr.toLowerCase();
            
            switch (matchedOp.toLowerCase()) {
              case '=':
                isMatch = String(cellVal) === valStr;
                break;
              case '!=':
              case '<>':
                isMatch = String(cellVal) !== valStr;
                break;
              case '>':
                isMatch = Number(cellVal) > Number(valStr);
                break;
              case '<':
                isMatch = Number(cellVal) < Number(valStr);
                break;
              case ' like ':
                const pattern = valLower.replace(/%/g, '.*');
                isMatch = new RegExp(`^${pattern}$`).test(cellValStr);
                break;
              default:
                isMatch = false;
            }
          }
        }
        
        if (isMatch) {
          affectedCount++;
          Object.keys(updates).forEach(k => {
            let newValObj: any = updates[k];
            if (typeof row[k] === 'number') {
              newValObj = Number(updates[k]);
            } else if (typeof row[k] === 'boolean') {
              newValObj = updates[k] === 'true' || updates[k] === '1';
            }
            row[k] = newValObj;
          });
        }
      });
      
      dbStore.notify(); // trigger Live React update!
      
      return {
        columns: ['affected_rows'],
        rows: [{ affected_rows: affectedCount }],
        affectedRows: affectedCount,
        error: null
      };
    }
    
    // DELETE
    if (lowerSql.startsWith('delete')) {
      const fromIdx = lowerSql.indexOf(' from ');
      if (fromIdx === -1) {
        throw new Error("Syntax Error: Missing FROM keyword in DELETE query");
      }
      
      let remainder = sql.substring(fromIdx + 6).trim();
      let remainderLower = remainder.toLowerCase();
      
      let tableName = remainder;
      let whereClause = '';
      
      const whereIdx = remainderLower.indexOf(' where ');
      if (whereIdx !== -1) {
        tableName = remainder.substring(0, whereIdx).trim();
        whereClause = remainder.substring(whereIdx + 7).trim();
      }
      
      const mappedKey = tableMapping[tableName?.toLowerCase()];
      if (!mappedKey) {
        throw new Error(`Execution Error: Table ${tableName} not found in relation catalog.`);
      }
      
      if (mappedKey === 'games') {
        throw new Error("Mutation Error: 'games' table is a read-only metadata system catalog.");
      }
      
      const targetDataset = [...((dbStore[mappedKey as keyof typeof dbStore] || []) as any[])];
      const initialCount = targetDataset.length;
      
      const filteredDataset = targetDataset.filter(row => {
        let isMatch = true;
        if (whereClause) {
          const operators = ['!=', '<>', '>=', '<=', '=', '>', '<', ' like '];
          let matchedOp = '';
          let opIdx = -1;
          for (const op of operators) {
            const idx = whereClause.toLowerCase().indexOf(op);
            if (idx !== -1) {
              matchedOp = op;
              opIdx = idx;
              break;
            }
          }
          
          if (opIdx !== -1) {
            const col = whereClause.substring(0, opIdx).trim();
            let valStr = whereClause.substring(opIdx + matchedOp.length).trim();
            if ((valStr.startsWith("'") && valStr.endsWith("'")) || (valStr.startsWith('"') && valStr.endsWith('"'))) {
              valStr = valStr.substring(1, valStr.length - 1);
            }
            
            const cellVal = row[col];
            const cellValStr = String(cellVal).toLowerCase();
            const valLower = valStr.toLowerCase();
            
            switch (matchedOp.toLowerCase()) {
              case '=':
                isMatch = String(cellVal) === valStr;
                break;
              case '!=':
              case '<>':
                isMatch = String(cellVal) !== valStr;
                break;
              case '>':
                isMatch = Number(cellVal) > Number(valStr);
                break;
              case '<':
                isMatch = Number(cellVal) < Number(valStr);
                break;
              case ' like ':
                const pattern = valLower.replace(/%/g, '.*');
                isMatch = new RegExp(`^${pattern}$`).test(cellValStr);
                break;
              default:
                isMatch = false;
            }
          }
        }
        return !isMatch; // Preserve rows that do NOT match delete filter
      });
      
      const affectedCount = initialCount - filteredDataset.length;
      (dbStore[mappedKey as keyof typeof dbStore] as any[]) = filteredDataset;
      dbStore.notify(); // refresh UI
      
      return {
        columns: ['affected_rows'],
        rows: [{ affected_rows: affectedCount }],
        affectedRows: affectedCount,
        error: null
      };
    }
    
    // INSERT INTO
    if (lowerSql.startsWith('insert into')) {
      const intoIdx = lowerSql.indexOf('insert into ');
      const valuesIdx = lowerSql.indexOf(' values');
      if (intoIdx === -1 || valuesIdx === -1) {
        throw new Error("Syntax Error: Expected INSERT INTO <table> (...) VALUES (...) keywords");
      }
      
      const tableAndCols = sql.substring(intoIdx + 12, valuesIdx).trim();
      const openParenIdx = tableAndCols.indexOf('(');
      const closeParenIdx = tableAndCols.indexOf(')');
      
      let tableName = tableAndCols;
      let colNames: string[] = [];
      
      if (openParenIdx !== -1 && closeParenIdx !== -1) {
        tableName = tableAndCols.substring(0, openParenIdx).trim();
        const colsStr = tableAndCols.substring(openParenIdx + 1, closeParenIdx).trim();
        colNames = colsStr.split(',').map(c => c.trim());
      }
      
      const mappedKey = tableMapping[tableName?.toLowerCase()];
      if (!mappedKey) {
        throw new Error(`Execution Error: Table "${tableName}" does not exist in SQLite workspace.`);
      }
      
      if (mappedKey === 'games') {
        throw new Error("Mutation Error: 'games' table is a read-only metadata system catalog.");
      }
      
      const valuesStr = sql.substring(valuesIdx + 7).trim();
      if (!valuesStr.startsWith('(') || !valuesStr.endsWith(')')) {
        throw new Error("Syntax Error: VALUES tuple must be wrapped inside (...) parentheses");
      }
      
      const content = valuesStr.substring(1, valuesStr.length - 1).trim();
      const valuesList: string[] = [];
      let temp = '';
      let inQuotes = false;
      let quoteChar = '';
      
      for (let i = 0; i < content.length; i++) {
        const char = content[i];
        if ((char === "'" || char === '"') && (i === 0 || content[i - 1] !== '\\')) {
          if (inQuotes && char === quoteChar) {
            inQuotes = false;
          } else if (!inQuotes) {
            inQuotes = true;
            quoteChar = char;
          } else {
            temp += char;
          }
        } else if (char === ',' && !inQuotes) {
          valuesList.push(temp.trim());
          temp = '';
        } else {
          temp += char;
        }
      }
      valuesList.push(temp.trim());
      
      const sanitizedValues = valuesList.map(v => {
        if ((v.startsWith("'") && v.endsWith("'")) || (v.startsWith('"') && v.endsWith('"'))) {
          return v.substring(1, v.length - 1);
        }
        return v;
      });
      
      if (colNames.length > 0 && colNames.length !== sanitizedValues.length) {
        throw new Error(`Execution Error: Columns count (${colNames.length}) mismatches values count (${sanitizedValues.length})`);
      }
      
      const newRow: Record<string, any> = {};
      if (colNames.length > 0) {
        colNames.forEach((col, idx) => {
          let val: any = sanitizedValues[idx];
          if (!isNaN(Number(val)) && val !== '') {
            val = Number(val);
          } else if (val === 'true') {
            val = true;
          } else if (val === 'false') {
            val = false;
          }
          newRow[col] = val;
        });
      } else {
        const dict: Record<string, string[]> = {
          users: ['id', 'email', 'password_hash', 'role', 'login_count', 'created_at', 'last_login'],
          profiles: ['user_id', 'display_name', 'nationality', 'skills', 'bio', 'avatar', 'updated_at'],
          games: ['game_id', 'game_name', 'description'],
          gameScores: ['score_id', 'user_id', 'game_id', 'score', 'level', 'updated_at'],
          chats: ['message_id', 'sender_id', 'receiver_id', 'message', 'created_at', 'status'],
          plans: ['plan_id', 'user_id', 'title', 'description', 'start_date', 'end_date', 'status'],
          notifications: ['notification_id', 'user_id', 'title', 'message', 'is_read', 'created_at'],
          userActivities: ['activity_id', 'user_id', 'login_time', 'logout_time', 'device_name', 'app_version', 'created_at'],
          adminLogs: ['log_id', 'admin_id', 'target_user_id', 'action', 'old_value', 'new_value', 'created_at']
        };
        const colsList = dict[mappedKey] || [];
        colsList.forEach((col, idx) => {
          if (sanitizedValues[idx] !== undefined) {
            let val: any = sanitizedValues[idx];
            if (!isNaN(Number(val)) && val !== '') {
              val = Number(val);
            } else if (val === 'true') {
              val = true;
            } else if (val === 'false') {
              val = false;
            }
            newRow[col] = val;
          }
        });
      }
      
      // Auto-fill defaults for primary requirements
      if (mappedKey === 'users') {
        if (!newRow.id) newRow.id = `user-${Math.floor(Math.random() * 1000000)}`;
        if (!newRow.created_at) newRow.created_at = new Date().toISOString();
        if (!newRow.login_count) newRow.login_count = 1;
      } else if (mappedKey === 'chats') {
        if (!newRow.message_id) newRow.message_id = `msg-${Math.floor(Math.random() * 1000000)}`;
        if (!newRow.created_at) newRow.created_at = new Date().toISOString();
      } else if (mappedKey === 'plans') {
        if (!newRow.plan_id) newRow.plan_id = Math.floor(Math.random() * 10000);
        if (!newRow.start_date) newRow.start_date = new Date().toISOString();
        if (!newRow.status) newRow.status = 'active';
      }
      
      (dbStore[mappedKey as keyof typeof dbStore] as any[]).push(newRow);
      dbStore.notify(); // refresh UI
      
      return {
        columns: ['status', 'inserted_id'],
        rows: [{ status: 'success', inserted_id: newRow.id || newRow.plan_id || newRow.score_id || newRow.message_id || 'row_inserted' }],
        affectedRows: 1,
        error: null
      };
    }
    
    throw new Error(`Syntax Error: Unsupported query token context: "${sql.split(/\s+/)[0]}". The built-in SQLite workbench engine compiles SELECT, INSERT, UPDATE, and DELETE dialect statements.`);
  };

  const handleSqliteExecute = (queryText?: string) => {
    const query = (queryText || sqliteQuery).trim();
    if (!query) {
      setSqliteResult({ columns: [], rows: [], error: 'Query prompt is blank. Please formulate a standard SQLite statement.' });
      return;
    }
    
    try {
      const result = parseAndExecuteSQL(query);
      setSqliteResult(result);
    } catch (err: any) {
      setSqliteResult({ columns: [], rows: [], error: err.message || 'SQLite Syntax compilation failed.' });
    }
  };

  // Run SQLite Query automatically on tab launch
  useEffect(() => {
    if (activeTab === 'sqlite') {
      handleSqliteExecute(sqliteQuery);
    }
  }, [activeTab]);

  // High resolution HTML5 Canvas ER diagram exporter to PNG
  const exportSchemaToPNG = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1180;
    canvas.height = 910;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Draw background
    ctx.fillStyle = '#0f172a'; // slate-900 bg
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw tech background dotted-grid pattern
    ctx.fillStyle = '#1e293b'; // slate-800 grid dots
    for (let x = 15; x < canvas.width; x += 25) {
      for (let y = 15; y < canvas.height; y += 25) {
        ctx.fillRect(x, y, 1.2, 1.2);
      }
    }

    // Title banner
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 20px system-ui, -apple-system, sans-serif';
    ctx.fillText('SQLite Workstation - Relational ERD Schema Catalog', 40, 50);

    ctx.fillStyle = '#94a3b8'; // slate-400
    ctx.font = '10.5px "JetBrains Mono", monospace';
    const buildDate = new Date().toLocaleString();
    ctx.fillText(`DATABASE EMBEDDED MEMORY ENGINES | COMPILED ON: ${buildDate} | PRIMARY IDENTITY AND SCORE ENTITIES`, 40, 72);

    // Separator line
    ctx.strokeStyle = '#334155'; // slate-700
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(40, 90);
    ctx.lineTo(canvas.width - 40, 90);
    ctx.stroke();

    // Accent strip
    ctx.fillStyle = '#2563eb'; // blue-600
    ctx.fillRect(40, 88, 120, 3);

    // Round rect helper for cross-browser safety
    const drawCustomRoundRect = (
      context: CanvasRenderingContext2D,
      rx: number,
      ry: number,
      rw: number,
      rh: number,
      rad: number
    ) => {
      if (typeof (context as any).roundRect === 'function') {
        (context as any).roundRect(rx, ry, rw, rh, rad);
      } else {
        context.beginPath();
        context.moveTo(rx + rad, ry);
        context.lineTo(rx + rw - rad, ry);
        context.quadraticCurveTo(rx + rw, ry, rx + rw, ry + rad);
        context.lineTo(rx + rw, ry + rh - rad);
        context.quadraticCurveTo(rx + rw, ry + rh, rx + rw - rad, ry + rh);
        context.lineTo(rx + rad, ry + rh);
        context.quadraticCurveTo(rx, ry + rh, rx, ry + rh - rad);
        context.lineTo(rx, ry + rad);
        context.quadraticCurveTo(rx, ry, rx + rad, ry);
        context.closePath();
      }
    };

    const tables = [
      {
        id: 'users',
        title: 'users',
        accent: '#2563eb', // Blue
        x: 60, y: 130, w: 260,
        columns: [
          { name: 'id', type: 'TEXT', isPK: true },
          { name: 'email', type: 'TEXT' },
          { name: 'password_hash', type: 'TEXT' },
          { name: 'role', type: 'TEXT' },
          { name: 'created_at', type: 'TEXT' },
          { name: 'last_login', type: 'TEXT' },
          { name: 'login_count', type: 'INTEGER' }
        ]
      },
      {
        id: 'profiles',
        title: 'profiles',
        accent: '#2563eb', // Blue
        x: 60, y: 382, w: 260,
        columns: [
          { name: 'user_id', type: 'TEXT', isPK: true, isFK: true },
          { name: 'display_name', type: 'TEXT' },
          { name: 'nationality', type: 'TEXT' },
          { name: 'skills', type: 'TEXT' },
          { name: 'bio', type: 'TEXT' },
          { name: 'avatar', type: 'TEXT' },
          { name: 'updated_at', type: 'TEXT' }
        ]
      },
      {
        id: 'notifications',
        title: 'notifications',
        accent: '#2563eb', // Blue
        x: 60, y: 635, w: 260,
        columns: [
          { name: 'notification_id', type: 'INTEGER', isPK: true },
          { name: 'user_id', type: 'TEXT', isFK: true },
          { name: 'title', type: 'TEXT' },
          { name: 'message', type: 'TEXT' },
          { name: 'is_read', type: 'BOOLEAN' },
          { name: 'created_at', type: 'TEXT' }
        ]
      },
      {
        id: 'plans',
        title: 'plans',
        accent: '#059669', // Emerald
        x: 430, y: 130, w: 260,
        columns: [
          { name: 'plan_id', type: 'INTEGER', isPK: true },
          { name: 'user_id', type: 'TEXT', isFK: true },
          { name: 'title', type: 'TEXT' },
          { name: 'description', type: 'TEXT' },
          { name: 'start_date', type: 'TEXT' },
          { name: 'end_date', type: 'TEXT' },
          { name: 'status', type: 'TEXT' }
        ]
      },
      {
        id: 'chats',
        title: 'chats',
        accent: '#059669', // Emerald
        x: 430, y: 382, w: 260,
        columns: [
          { name: 'message_id', type: 'TEXT', isPK: true },
          { name: 'sender_id', type: 'TEXT', isFK: true },
          { name: 'receiver_id', type: 'TEXT', isFK: true },
          { name: 'message', type: 'TEXT' },
          { name: 'created_at', type: 'TEXT' },
          { name: 'status', type: 'TEXT' }
        ]
      },
      {
        id: 'userActivities',
        title: 'userActivities',
        accent: '#059669', // Emerald
        x: 430, y: 635, w: 260,
        columns: [
          { name: 'activity_id', type: 'INTEGER', isPK: true },
          { name: 'user_id', type: 'TEXT', isFK: true },
          { name: 'login_time', type: 'TEXT' },
          { name: 'logout_time', type: 'TEXT' },
          { name: 'device_name', type: 'TEXT' },
          { name: 'app_version', type: 'TEXT' },
          { name: 'created_at', type: 'TEXT' }
        ]
      },
      {
        id: 'games',
        title: 'games',
        accent: '#e11d48', // Rose
        x: 800, y: 130, w: 260,
        columns: [
          { name: 'game_id', type: 'TEXT', isPK: true },
          { name: 'game_name', type: 'TEXT' },
          { name: 'description', type: 'TEXT' }
        ]
      },
      {
        id: 'gameScores',
        title: 'gameScores',
        accent: '#e11d48', // Rose
        x: 800, y: 282, w: 260,
        columns: [
          { name: 'score_id', type: 'INTEGER', isPK: true },
          { name: 'user_id', type: 'TEXT', isFK: true },
          { name: 'game_id', type: 'TEXT', isFK: true },
          { name: 'score', type: 'INTEGER' },
          { name: 'level', type: 'INTEGER' },
          { name: 'updated_at', type: 'TEXT' }
        ]
      },
      {
        id: 'adminLogs',
        title: 'adminLogs',
        accent: '#e11d48', // Rose
        x: 800, y: 512, w: 260,
        columns: [
          { name: 'log_id', type: 'INTEGER', isPK: true },
          { name: 'admin_id', type: 'TEXT', isFK: true },
          { name: 'target_user_id', type: 'TEXT', isFK: true },
          { name: 'action', type: 'TEXT' },
          { name: 'old_value', type: 'TEXT' },
          { name: 'new_value', type: 'TEXT' },
          { name: 'created_at', type: 'TEXT' }
        ]
      }
    ];

    const colCenters: Record<string, { x: number, y: number, side: 'left' | 'right' }> = {};

    // Render table nodes
    tables.forEach(table => {
      const colCount = table.columns.length;
      const headerHeight = 36;
      const colHeight = 22;
      const tableHeight = headerHeight + (colCount * colHeight) + 12;

      // Card shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 5;

      // Card body
      ctx.fillStyle = '#0b1329'; // deep table navy
      ctx.beginPath();
      drawCustomRoundRect(ctx, table.x, table.y, table.w, tableHeight, 10);
      ctx.fill();

      // Reset shadow
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;

      // Border outline
      ctx.strokeStyle = '#1e293b'; // slate-800
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      drawCustomRoundRect(ctx, table.x, table.y, table.w, tableHeight, 10);
      ctx.stroke();

      // Color banner header bar
      ctx.fillStyle = table.accent;
      ctx.beginPath();
      ctx.moveTo(table.x + 10, table.y + 1);
      ctx.lineTo(table.x + table.w - 10, table.y + 1);
      ctx.quadraticCurveTo(table.x + table.w, table.y + 1, table.x + table.w, table.y + 10);
      ctx.lineTo(table.x + table.w, table.y + headerHeight);
      ctx.lineTo(table.x, table.y + headerHeight);
      ctx.lineTo(table.x, table.y + 10);
      ctx.quadraticCurveTo(table.x, table.y + 1, table.x + 10, table.y + 1);
      ctx.closePath();
      ctx.fill();

      // Header title
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(table.title, table.x + 14, table.y + 22);

      // Total cols badge
      ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.beginPath();
      drawCustomRoundRect(ctx, table.x + table.w - 66, table.y + 9, 52, 18, 9);
      ctx.fill();
      
      ctx.fillStyle = '#ffffff';
      ctx.font = 'normal 9px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${colCount} COLS`, table.x + table.w - 40, table.y + 21);
      ctx.textAlign = 'left';

      // Draw columns list
      table.columns.forEach((col, idx) => {
        const colY = table.y + headerHeight + (idx * colHeight) + 16;
        const side = table.x < 400 ? 'right' : table.x > 700 ? 'left' : 'left';
        colCenters[`${table.id}.${col.name}`] = {
          x: side === 'right' ? (table.x + table.w) : table.x,
          y: colY - 3,
          side
        };

        // Row border
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(table.x + 8, colY - 12);
        ctx.lineTo(table.x + table.w - 8, colY - 12);
        ctx.stroke();

        // Print column text
        if (col.isPK) {
          ctx.fillStyle = '#fbbf24'; // gold for pk key
        } else if (col.isFK) {
          ctx.fillStyle = '#38bdf8'; // sky blue for fk key
        } else {
          ctx.fillStyle = '#94a3b8'; // light text gray
        }
        ctx.font = 'bold 11px system-ui, -apple-system, sans-serif';
        ctx.fillText(col.name, table.x + 14, colY - 1);

        // Key Badges
        if (col.isPK) {
          ctx.fillStyle = '#fbbf24';
          ctx.font = 'bold 7.5px monospace';
          ctx.fillText('PK', table.x + 130, colY - 2);
        }
        if (col.isFK) {
          ctx.fillStyle = '#38bdf8';
          ctx.font = 'bold 7.5px monospace';
          ctx.fillText('FK', col.isPK ? table.x + 146 : table.x + 130, colY - 2);
        }

        // Data types
        ctx.fillStyle = '#475569'; // light muted slate
        ctx.font = 'normal 9.5px monospace';
        ctx.textAlign = 'right';
        ctx.fillText(col.type, table.x + table.w - 14, colY - 1);
        ctx.textAlign = 'left'; // reset text align
      });
    });

    // Drawing relationship lines between corresponding tables
    const relations = [
      { from: 'users.id', to: 'profiles.user_id', color: '#60a5fa' },
      { from: 'users.id', to: 'notifications.user_id', color: '#60a5fa' },
      { from: 'users.id', to: 'plans.user_id', color: '#34d399' },
      { from: 'users.id', to: 'chats.sender_id', color: '#34d399' },
      { from: 'users.id', to: 'userActivities.user_id', color: '#34d399' },
      { from: 'users.id', to: 'gameScores.user_id', color: '#fb7185' },
      { from: 'users.id', to: 'adminLogs.admin_id', color: '#fb7185' },
      { from: 'games.game_id', to: 'gameScores.game_id', color: '#f43f5e' }
    ];

    relations.forEach(rel => {
      const start = colCenters[rel.from];
      const end = colCenters[rel.to];
      if (start && end) {
        ctx.strokeStyle = rel.color;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(start.x, start.y);

        // Smooth Bezier controls
        let c1x = start.x;
        let c1y = start.y;
        let c2x = end.x;
        let c2y = end.y;

        if (start.side === 'right' && end.side === 'left') {
          const dx = (end.x - start.x) * 0.45;
          c1x = start.x + dx;
          c2x = end.x - dx;
        } else if (start.side === 'right' && end.side === 'right') {
          const dx = 60;
          c1x = start.x + dx;
          c2x = end.x + dx;
        } else if (start.side === 'left' && end.side === 'left') {
          const dx = -60;
          c1x = start.x + dx;
          c2x = end.x + dx;
        } else {
          const dx = (start.x - end.x) * 0.45;
          c1x = start.x - dx;
          c2x = end.x + dx;
        }

        ctx.bezierCurveTo(c1x, c1y, c2x, c2y, end.x, end.y);
        ctx.stroke();

        // Connector micro-dots at endpoints
        ctx.fillStyle = rel.color;
        ctx.beginPath();
        ctx.arc(start.x, start.y, 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(end.x, end.y, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Technical Footer watermark
    ctx.fillStyle = '#475569';
    ctx.font = 'normal 9.5px monospace';
    ctx.fillText('SQLITE GRAPH LENS CANVAS RENDERING EXPORT ENGINE | PRESET SEEDS REPLICATED', 40, canvas.height - 25);

    // Dynamic download link
    const link = document.createElement('a');
    link.download = `sqlite-schema-diagram-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // Ask Gemini SDK Expert Call
  const handleGeminiSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!geminiPrompt.trim()) return;

    setGeminiLoading(true);
    setGeminiResponse('');
    setGeminiError('');

    try {
      const response = await fetch('/api/gemini/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: geminiPrompt,
          fileName: selectedFile.name,
          fileCode: selectedFile.code
        })
      });

      const data = await response.json();
      if (data.success) {
        setGeminiResponse(data.text);
      } else {
        setGeminiError(data.error || 'Unable to consult SDK Expert');
      }
    } catch (err: any) {
      setGeminiError(err.message || 'Network lookup timeout or error.');
    } finally {
      setGeminiLoading(false);
    }
  };

  // Seed profiles helper for quick-fill sign-in
  const quickAuth = (userType: 'firm' | 'alex' | 'admin') => {
    let email = '';
    let pass = '';
    if (userType === 'firm') { email = 'firm@gmail.com'; pass = 'firm1234'; }
    else if (userType === 'alex') { email = 'alex.pro@corp.com'; pass = 'alexpass'; }
    else if (userType === 'admin') { email = 'firmnavakoon2548@gmail.com'; pass = 'admin777'; }
    
    setAuthEmail(email);
    setAuthPass(pass);
    setAuthIsRegisterForm(false);
  };

  return (
    <div id="firm-root-container" className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      
      {/* Dynamic Header */}
      <header id="main-header" className="border-b border-slate-800 bg-slate-950/80 backdrop-blur-md sticky top-0 z-50 py-3 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-3">
          
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-600/10 border border-blue-500/30 flex items-center justify-center animate-pulse">
              <span className="text-xl text-blue-400 font-extrabold font-mono">54</span>
            </div>
            <div>
              <h1 className="text-lg font-black tracking-wider text-white">FIRM LABS</h1>
              <p className="text-xs text-slate-400 flex items-center gap-1">
                <span className="inline-block w-2-h-2 bg-emerald-500 rounded-full animate-ping"></span>
                Expo Go SDK 54 Architecture Lab
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs bg-slate-800 border border-slate-700/60 text-slate-300 font-mono px-2.5 py-1 rounded-md">
              🎯 7 Screens
            </span>
            <span className="text-xs bg-slate-800 border border-slate-700/60 text-slate-300 font-mono px-2.5 py-1 rounded-md">
              🧱 7 Components
            </span>
            <span className="text-xs bg-slate-800 border border-slate-700/60 text-slate-300 font-mono px-2.5 py-1 rounded-md">
              🗄️ 9 Tables SQL
            </span>
            <div className={`text-xs px-2.5 py-1 rounded-md border text-white transition-all ${soundPulse ? 'bg-emerald-600 border-emerald-400 scale-105' : 'bg-slate-950 border-slate-800 text-slate-400'}`}>
              💬 {dbState.networkLogs.length > 0 ? 'REST API ACTIVE' : 'API SILENT'}
            </div>
          </div>

        </div>
      </header>

      {/* Main Grid View */}
      <main id="workspace-grid" className="flex-1 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 p-4">
        
        {/* LEFT COLUMN: INTERACTIVE PHONE EMULATOR (Span 5) */}
        <section id="emulator-column" className="lg:col-span-5 flex flex-col items-center gap-4">
          
          {/* Emulator Mode Switches */}
          <div className="w-full flex justify-between items-center px-2">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Smartphone className="w-3.5 h-3.5 text-blue-500" />
              Expo Device Stream
            </div>
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
              <button
                id="toggle-view-skin"
                className={`text-xs px-3 py-1 rounded-md font-bold transition-all ${viewMode === 'skin' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                onClick={() => setViewMode('skin')}
              >
                🖥️ Screen UI
              </button>
              <button
                id="toggle-view-source"
                className={`text-xs px-3 py-1 rounded-md font-bold transition-all ${viewMode === 'source' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'}`}
                onClick={() => setViewMode('source')}
              >
                📄 Code
              </button>
            </div>
          </div>

          {viewMode === 'skin' ? (
            /* REAL SMARTPHONE CASE SHADING */
            <div id="phone-case" className="relative w-full max-w-[370px] aspect-[9/18.5] bg-slate-950 rounded-[44px] p-3.5 border-4 border-slate-800 shadow-2xl flex flex-col overflow-hidden ring-12 ring-slate-900/40">
              
              {/* Speaker Hole & Camera notch container */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-40 flex items-start justify-center">
                <div className="w-12 h-1 bg-slate-800 rounded-full mt-1.5" />
              </div>

              {/* Expo screen interior */}
              <div className={`flex-1 rounded-[32px] overflow-hidden flex flex-col relative transition-all duration-300 ${isDarkTheme ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-900'}`}>
                
                {/* Simulated Device OS Bar */}
                <div className={`h-8 pt-2.5 px-6 flex justify-between items-center text-[10px] font-mono z-30 font-extrabold ${isDarkTheme ? 'text-slate-400 bg-slate-950' : 'text-slate-600 bg-slate-100'}`}>
                  <span>06:19 AM</span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] bg-slate-800 text-white px-1 py-0.5 rounded-sm scale-90">SDK 54</span>
                    <span>🔋 100%</span>
                  </div>
                </div>

                {/* EMULATOR SCREEN DISPATCHER */}
                <div className="flex-1 overflow-y-auto flex flex-col text-sm relative">
                  
                  {/* PAGE 1: SPLASH LOADER */}
                  {emulatorScreen === 'Page001' && (
                    <div id="screen-page001" className="flex-1 bg-slate-950 text-white flex flex-col justify-between items-center p-6 py-12 text-center">
                      <div className="flex-1 flex flex-col justify-center items-center">
                        <div className="w-20 h-20 rounded-full bg-blue-500/10 border-2 border-blue-500 flex items-center justify-center mb-6 animate-pulse">
                          <span className="text-4xl text-blue-500 font-light">⌬</span>
                        </div>
                        <h2 className="text-xl font-extrabold tracking-widest text-white">FIRM LABS</h2>
                        <p className="text-xs text-slate-400 tracking-wider mt-1.5 uppercase">Expo SDK 54 Core</p>
                      </div>

                      <div className="flex flex-col items-center gap-3 w-full">
                        <div className="flex gap-1">
                          <span className={`w-2 h-2 rounded-full ${splashStep >= 0 ? 'bg-blue-500 animate-bounce' : 'bg-slate-800'}`} />
                          <span className={`w-2 h-2 rounded-full ${splashStep >= 1 ? 'bg-blue-500 animate-bounce [animation-delay:0.2s]' : 'bg-slate-800'}`} />
                          <span className={`w-2 h-2 rounded-full ${splashStep >= 2 ? 'bg-blue-500 animate-bounce [animation-delay:0.4s]' : 'bg-slate-800'}`} />
                        </div>
                        <p className="text-[11px] text-slate-500 font-mono tracking-wide">{splashLoadingText}</p>
                      </div>
                    </div>
                  )}

                  {/* PAGE 2: LOGIN / REGISTER */}
                  {emulatorScreen === 'Page002' && (
                    <div id="screen-page002" className={`flex-1 p-5 ${isDarkTheme ? 'bg-slate-950' : 'bg-slate-50'}`}>
                      <div className="text-center mb-6 mt-2">
                        <span className="text-[10px] text-blue-500 font-extrabold bg-blue-500/10 px-2 py-0.5 rounded-full uppercase tracking-wider">
                          Layer 3 Token Auth
                        </span>
                        <h2 className={`text-xl font-black mt-1 ${isDarkTheme ? 'text-white' : 'text-slate-900'}`}>
                          {authIsRegisterForm ? 'Create Register' : 'Welcome Creator'}
                        </h2>
                        <p className="text-[11px] text-slate-400 mt-1">
                          Enter your credential parameters to sync.
                        </p>
                      </div>

                      <form onSubmit={authIsRegisterForm ? executeRegister : executeLogin} className="space-y-3.5">
                        {authIsRegisterForm && (
                          <div>
                            <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Display Name *</label>
                            <input
                              type="text"
                              value={authName}
                              onChange={e => setAuthName(e.target.value)}
                              className="w-full text-xs p-2.5 rounded-lg border bg-slate-900/60 border-slate-800 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                              placeholder="e.g. Firm Navakoon"
                            />
                          </div>
                        )}

                        <div>
                          <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Email Address *</label>
                          <input
                            type="email"
                            value={authEmail}
                            onChange={e => setAuthEmail(e.target.value)}
                            className="w-full text-xs p-2.5 rounded-lg border bg-slate-900/60 border-slate-800 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                            placeholder="e.g. firm@gmail.com"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Secret Password *</label>
                          <input
                            type="password"
                            value={authPass}
                            onChange={e => setAuthPass(e.target.value)}
                            className="w-full text-xs p-2.5 rounded-lg border bg-slate-900/60 border-slate-800 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                            placeholder="••••••••••"
                          />
                        </div>

                        {authIsRegisterForm && (
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Country</label>
                              <input
                                type="text"
                                value={authNationality}
                                onChange={e => setAuthNationality(e.target.value)}
                                className="w-full text-xs p-2.5 rounded-lg border bg-slate-900/60 border-slate-800 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] uppercase font-bold text-slate-400 block mb-1">Skills</label>
                              <input
                                type="text"
                                value={authSkills}
                                onChange={e => setAuthSkills(e.target.value)}
                                className="w-full text-xs p-2.5 rounded-lg border bg-slate-900/60 border-slate-800 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                              />
                            </div>
                          </div>
                        )}

                        <button
                          type="submit"
                          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-xs font-bold transition-all tracking-wider mt-4 shadow-md flex items-center justify-center gap-2"
                        >
                          {authLoading ? 'Signing Transaction...' : authIsRegisterForm ? 'CREATE SECURITY REGISTRY' : 'AUTHORIZE CONNECTION'}
                        </button>
                      </form>

                      {/* Presets Quick Fill helper cards */}
                      <div className="mt-6 border-t border-slate-800/60 pt-4 text-center">
                        <p id="quickfill" className="text-[9px] uppercase tracking-wider text-slate-400 font-bold">Quick-Fill Study Tokens</p>
                        <div className="flex justify-center gap-1.5 mt-2 flex-wrap">
                          <button
                            className="bg-slate-900/80 hover:bg-slate-800 text-blue-400 text-[10px] font-bold px-2 py-1 rounded-md border border-blue-500/20"
                            onClick={() => quickAuth('firm')}
                          >
                            Firm (User)
                          </button>
                          <button
                            className="bg-slate-900/80 hover:bg-slate-800 text-emerald-400 text-[10px] font-bold px-2 py-1 rounded-md border border-emerald-500/20"
                            onClick={() => quickAuth('alex')}
                          >
                            Alex (Prop)
                          </button>
                          <button
                            className="bg-slate-900/80 hover:bg-slate-800 text-amber-500 text-[10px] font-bold px-2 py-1 rounded-md border border-amber-500/20"
                            onClick={() => quickAuth('admin')}
                          >
                            Admin (Audit)
                          </button>
                        </div>
                      </div>

                      <div className="text-center mt-5">
                        <button
                          className="text-xs text-blue-500 hover:underline font-bold"
                          onClick={() => setAuthIsRegisterForm(!authIsRegisterForm)}
                        >
                          {authIsRegisterForm ? 'Already registered? Login here' : "No account? Formulate one"}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* PAGE 3: HOME DASHBOARD */}
                  {emulatorScreen === 'Page003' && (
                    <div id="screen-page003" className={`flex-1 p-5 flex flex-col ${isDarkTheme ? 'bg-slate-950' : 'bg-slate-50'}`}>
                      
                      <div className="flex justify-between items-center mb-5 mt-1">
                        <div>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Workspace</p>
                          <h2 className={`text-lg font-black leading-tight ${isDarkTheme ? 'text-white' : 'text-slate-900'}`}>
                            {dbState.currentProfile?.display_name || 'Anonymous Student'}
                          </h2>
                          <span className="text-[9px] bg-blue-500/10 text-blue-500 px-1.5 py-0.5 rounded-full font-extrabold uppercase font-mono mt-1 inline-block">
                            Role: {dbState.currentUser?.role}
                          </span>
                        </div>
                        <button
                          className="text-xs bg-slate-900/80 border border-slate-800 p-1.5 rounded-full text-slate-300 hover:text-white"
                          onClick={() => setIsDarkTheme(!isDarkTheme)}
                        >
                          {isDarkTheme ? '🌙' : '☀️'}
                        </button>
                      </div>

                      {/* Real notification alert row */}
                      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-3 mb-5 flex items-center gap-2.5">
                        <span className="text-lg">📬</span>
                        <p className="text-[10.5px] text-emerald-400 font-semibold leading-tight">
                          Synced with cloud Postgres database successfully. 3 notifications wait.
                        </p>
                      </div>

                      {/* Visual Dashboard grids */}
                      <div className="space-y-3 flex-1 flex flex-col justify-start">
                        
                        <button
                          className="w-full text-left bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 rounded-xl p-3.5 flex items-center justify-between transition-all"
                          onClick={() => handlePageChange('Page004')}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">🎮</span>
                            <div>
                              <p className="text-xs font-black text-white leading-none">Gaming Lobby</p>
                              <p className="text-[10px] text-slate-500 mt-1">Submit reflex scoring lines</p>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-600" />
                        </button>

                        <button
                          className="w-full text-left bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 rounded-xl p-3.5 flex items-center justify-between transition-all"
                          onClick={() => handlePageChange('Page005')}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">💬</span>
                            <div>
                              <p className="text-xs font-black text-white leading-none">Secure Advisor Chat</p>
                              <p className="text-[10px] text-slate-500 mt-1">SDK answers instantly</p>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-600" />
                        </button>

                        <button
                          className="w-full text-left bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 rounded-xl p-3.5 flex items-center justify-between transition-all"
                          onClick={() => handlePageChange('Page006')}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">📋</span>
                            <div>
                              <p className="text-xs font-black text-white leading-none">Planner Roadmap</p>
                              <p className="text-[10px] text-slate-500 mt-1">Formulate schedule milestones</p>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-600" />
                        </button>

                        <button
                          className="w-full text-left bg-slate-900/60 hover:bg-slate-900 border border-slate-800/80 rounded-xl p-3.5 flex items-center justify-between transition-all"
                          onClick={() => handlePageChange('Page007')}
                        >
                          <div className="flex items-center gap-3">
                            <span className="text-2xl">👤</span>
                            <div>
                              <p className="text-xs font-black text-white leading-none">Private Profile</p>
                              <p className="text-[10px] text-slate-500 mt-1">Account traits and activity</p>
                            </div>
                          </div>
                          <ChevronRight className="w-4 h-4 text-slate-600" />
                        </button>

                      </div>

                      {/* Log out footer */}
                      <button
                        className="w-full border border-rose-500/30 hover:border-rose-500 bg-rose-500/5 hover:bg-rose-500/10 text-rose-400 py-3 rounded-xl text-[10.5px] font-black tracking-widest mt-6 transition-all"
                        onClick={() => {
                          dbStore.apiLogout();
                          handlePageChange('Page002');
                        }}
                      >
                        🔒 DISCONNECT SESSION TOKEN
                      </button>

                    </div>
                  )}

                  {/* PAGE 4: GAME */}
                  {emulatorScreen === 'Page004' && (
                    <div id="screen-page004" className="flex-1 p-5 flex flex-col justify-between bg-slate-950">
                      
                      <div>
                        <div className="flex items-center justify-between mb-4 mt-1">
                          <button
                            className="text-xs font-bold text-blue-500 hover:underline"
                            onClick={() => handlePageChange('Page003')}
                          >
                            ← Dashboard
                          </button>
                          <span className="text-[10px] text-amber-500 font-bold font-mono">Game: firm_reflex</span>
                        </div>
                        <h2 className="text-lg font-black text-white">Reflex Node</h2>
                        <p className="text-[11px] text-slate-400 mt-0.5">TAP target fast. Then submit score.</p>
                      </div>

                      {/* Game Console Screen */}
                      <div className="my-3 flex-1 bg-slate-900 border border-slate-800 rounded-2xl relative overflow-hidden flex items-center justify-center min-h-[160px]">
                        <div className="absolute top-2 left-3 flex justify-between right-3 text-[10px] font-mono text-slate-500 font-bold">
                          <span>STAGE {gameLevel}</span>
                          <span className="text-emerald-400">{gameScore} PTS</span>
                        </div>

                        {/* Interactive Click node target */}
                        <button
                          type="button"
                          className="absolute w-14 h-14 rounded-full bg-emerald-500 border-2 border-emerald-300 shadow-xl flex items-center justify-center text-[10px] font-extrabold text-white select-none transition-all active:scale-95 animate-ping-once"
                          style={{ top: activeTargetPos.top, left: activeTargetPos.left }}
                          onClick={handleGameTap}
                        >
                          TAP
                        </button>
                        
                        <div className="text-[9px] text-slate-600 uppercase font-bold absolute bottom-2 tracking-widest text-center w-full">
                          +120 XP Multiplier Ready
                        </div>
                      </div>

                      {/* Progress meter */}
                      <div className="my-2.5">
                        <div className="w-full bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800">
                          <div className="bg-emerald-500 h-full transition-all duration-300" style={{ width: `${Math.min((gameScore / (gameLevel * 1000)) * 100, 100)}%` }} />
                        </div>
                        <span className="text-[9px] text-slate-500 block text-right mt-1 font-bold">
                          {gameScore} / {gameLevel * 1000} XP TO STAGE {gameLevel + 1}
                        </span>
                      </div>

                      {/* Locked Score synchronizer */}
                      <button
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs mt-2 disabled:opacity-50"
                        disabled={gameScore === 0 || gameSaving}
                        onClick={handleScoreSyncCommit}
                      >
                        {gameSaving ? 'Syncing...' : `🔒 DEPOSIT ${gameScore} PTS TO LEADERBOARD`}
                      </button>

                    </div>
                  )}

                  {/* PAGE 5: CHAT ROOM */}
                  {emulatorScreen === 'Page005' && (
                    <div id="screen-page005" className="flex-1 bg-slate-950 flex flex-col justify-between">
                      
                      <div className="p-4 bg-slate-900 border-b border-slate-800">
                        <div className="flex items-center justify-between mb-2">
                          <button
                            className="text-xs font-bold text-blue-500 hover:underline"
                            onClick={() => handlePageChange('Page003')}
                          >
                            ← Close Hub
                          </button>
                          <span className="text-[10px] text-emerald-500 font-extrabold flex items-center gap-1">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                            Advisor Live
                          </span>
                        </div>
                        <h2 className="text-base font-black text-white">Architect Chat</h2>
                        <p className="text-[10px] text-slate-500">Ask tips on converting layouts to physical React Native app.</p>
                      </div>

                      {/* List messages */}
                      <div className="flex-1 overflow-y-auto p-4 space-y-3.5 flex flex-col justify-end">
                        {dbState.chats
                          .filter(c => c.sender_id === dbState.currentUser?.id || c.receiver_id === dbState.currentUser?.id)
                          .map((msg, index) => {
                            const isMe = msg.sender_id === dbState.currentUser?.id;
                            return (
                              <div key={index} className={`flex flex-col max-w-[80%] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}>
                                <span className="text-[8.5px] uppercase text-slate-500 font-bold mb-0.5 px-1">
                                  {isMe ? 'You' : 'Architect Bot'}
                                </span>
                                <div className={`p-3 rounded-2xl text-[11.5px] leading-relaxed select-text ${isMe ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-slate-900 border border-slate-850 text-slate-200 rounded-tl-none'}`}>
                                  {msg.message}
                                </div>
                              </div>
                            );
                          })}
                      </div>

                      {/* Input row */}
                      <form onSubmit={handleChatSend} className="p-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2">
                        <input
                          type="text"
                          value={chatInput}
                          onChange={e => setChatInput(e.target.value)}
                          className="flex-1 text-xs p-2.5 rounded-lg border bg-slate-950 border-slate-800 text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                          placeholder="Type inquiry (e.g. AsyncStorage)..."
                          disabled={chatSending}
                        />
                        <button
                          type="submit"
                          className="bg-blue-600 hover:bg-blue-700 text-white p-2.5 rounded-lg text-xs font-bold"
                          disabled={chatSending}
                        >
                          <Send className="w-3.5 h-3.5" />
                        </button>
                      </form>

                    </div>
                  )}

                  {/* PAGE 6: PLANNING */}
                  {emulatorScreen === 'Page006' && (
                    <div id="screen-page006" className="flex-1 p-5 flex flex-col justify-between bg-slate-950">
                      
                      <div>
                        <div className="flex items-center justify-between mb-4 mt-1">
                          <button
                            className="text-xs font-bold text-blue-500 hover:underline"
                            onClick={() => handlePageChange('Page003')}
                          >
                            ← Back
                          </button>
                          <span className="text-[10px] text-purple-400 font-bold font-mono">Row Insertion</span>
                        </div>
                        <h2 className="text-lg font-black text-white">Roadmap Builder</h2>
                        <p className="text-[11px] text-slate-400">Push schedules to Postgres database instantly.</p>
                      </div>

                      {/* Simple fast plan creator form */}
                      <div className="my-3 bg-slate-900 overflow-hidden border border-slate-850 rounded-2xl p-4 space-y-2">
                        <span className="text-[9px] text-slate-500 uppercase tracking-widest font-extrabold block">New Roadmap Plan Entry</span>
                        <input
                          type="text"
                          className="w-full text-xs p-2 rounded-lg border bg-slate-950 border-slate-800 text-white focus:outline-none"
                          placeholder="Milestone title..."
                          value={planTitle}
                          onChange={e => setPlanTitle(e.target.value)}
                        />
                        <input
                          type="text"
                          className="w-full text-xs p-2 rounded-lg border bg-slate-950 border-slate-800 text-white focus:outline-none"
                          placeholder="Brief description checklist..."
                          value={planDesc}
                          onChange={e => setPlanDesc(e.target.value)}
                        />
                        <button
                          type="button"
                          className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-xs font-bold text-white transition-all"
                          onClick={() => {
                            if (!planTitle) { alert('Specify task title.'); return; }
                            dbStore.apiCreatePlan(planTitle, planDesc);
                            setPlanTitle('');
                            setPlanDesc('');
                          }}
                        >
                          ALLOCATE DATABASE ROW
                        </button>
                      </div>

                      {/* Render listings inside phone */}
                      <div className="flex-1 overflow-y-auto space-y-2 mt-2">
                        {dbState.plans
                          .filter(p => p.user_id === dbState.currentUser?.id)
                          .map((item, index) => (
                            <div key={index} className="bg-slate-900 border border-slate-850 rounded-xl p-3 flex justify-between items-center bg-slate-900/40">
                              <div className="flex items-center gap-2 flex-1">
                                <button
                                  className={`w-4 h-4 rounded-full border flex items-center justify-center ${item.status === 'completed' ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-slate-600'}`}
                                  onClick={() => dbStore.apiUpdatePlanStatus(item.plan_id, item.status === 'completed' ? 'active' : 'completed')}
                                >
                                  {item.status === 'completed' && <span className="text-[9px] font-bold">✓</span>}
                                </button>
                                <div>
                                  <p className={`text-[12px] font-bold leading-tight ${item.status === 'completed' ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                                    {item.title}
                                  </p>
                                  <p className="text-[9px] text-slate-500 leading-tight mt-0.5">{item.description}</p>
                                </div>
                              </div>
                              <button
                                className="text-slate-600 hover:text-red-400 p-1"
                                onClick={() => dbStore.apiDeletePlan(item.plan_id)}
                              >
                                ✕
                              </button>
                            </div>
                          ))}
                      </div>

                    </div>
                  )}

                  {/* PAGE 7: PROFILE */}
                  {emulatorScreen === 'Page007' && (
                    <div id="screen-page007" className="flex-1 p-5 flex flex-col justify-between bg-slate-950">
                      
                      <div className="overflow-y-auto flex-1 space-y-4">
                        <div className="flex items-center justify-between mb-1 mt-1">
                          <button
                            className="text-xs font-bold text-blue-500 hover:underline"
                            onClick={() => handlePageChange('Page003')}
                          >
                            ← Back
                          </button>
                          <span className="text-[10px] text-slate-500 font-bold uppercase">Settings Private</span>
                        </div>

                        {/* Profile traits display inside phone */}
                        <div className="bg-slate-900 border border-slate-850 rounded-2xl p-4 text-center space-y-3.5">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center font-bold text-white text-lg mx-auto">
                            {dbState.currentProfile?.display_name?.charAt(0).toUpperCase() || 'S'}
                          </div>
                          <div>
                            <h3 className="text-sm font-black text-white">{dbState.currentProfile?.display_name}</h3>
                            <p className="text-[10px] text-slate-400 select-text">{dbState.currentUser?.email}</p>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-left pt-2 border-t border-slate-800">
                            <div>
                              <span className="text-[9px] text-slate-500 uppercase block font-bold">Registry Land</span>
                              <span className="text-[11px] text-slate-300 font-bold">🇹🇭 {dbState.currentProfile?.nationality}</span>
                            </div>
                            <div>
                              <span className="text-[9px] text-slate-500 uppercase block font-bold">Skills Size</span>
                              <span className="text-[11px] text-slate-300 font-bold">{dbState.currentProfile?.skills?.length} Tags</span>
                            </div>
                          </div>
                        </div>

                        {/* Live input dynamic modifications inside phone */}
                        <form onSubmit={handleModifyProfileSave} className="space-y-3">
                          <span className="text-[10px] uppercase text-slate-500 font-extrabold tracking-widest block mb-1">Edit Demographics</span>
                          <input
                            type="text"
                            value={profName}
                            onChange={e => setProfName(e.target.value)}
                            className="w-full text-xs p-2 rounded-lg border bg-slate-900 border-slate-800 text-white"
                            placeholder="Display name..."
                          />
                          <input
                            type="text"
                            value={profNationality}
                            onChange={e => setProfNationality(e.target.value)}
                            className="w-full text-xs p-2 rounded-lg border bg-slate-900 border-slate-800 text-white"
                            placeholder="Country..."
                          />
                          <input
                            type="text"
                            value={profSkills}
                            onChange={e => setProfSkills(e.target.value)}
                            className="w-full text-xs p-2 rounded-lg border bg-slate-900 border-slate-800 text-white"
                            placeholder="Skills tags comma separated..."
                          />
                          <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg text-xs font-bold text-white"
                          >
                            SYNCHRONIZE TO CLOUD DB
                          </button>
                        </form>

                        {/* Password Hash modification inside phone */}
                        <form onSubmit={handleSecPassChange} className="border-t border-slate-800 pt-3 space-y-3">
                          <span className="text-[10px] uppercase text-rose-500 font-extrabold tracking-widest block mb-1">Rotate Password Hash</span>
                          <input
                            type="password"
                            placeholder="Current secret..."
                            className="w-full text-xs p-2 rounded-lg border bg-slate-900 border-slate-850 text-white"
                            value={oldSecPass}
                            onChange={e => setOldSecPass(e.target.value)}
                          />
                          <input
                            type="password"
                            placeholder="New secure password..."
                            className="w-full text-xs p-2 rounded-lg border bg-slate-900 border-slate-850 text-white"
                            value={newSecPass}
                            onChange={e => setNewSecPass(e.target.value)}
                          />
                          <button
                            type="submit"
                            className="w-full bg-rose-950 hover:bg-rose-900 border border-rose-500/30 text-rose-400 py-2 rounded-lg text-xs font-bold"
                          >
                            COMMIT HASH TRANSITION
                          </button>
                        </form>

                      </div>

                    </div>
                  )}

                </div>

                {/* Simulated Physical Bottom Indicator Bar */}
                <div className="h-6 bg-slate-950 flex items-center justify-center relative">
                  <div className="w-28 h-1 bg-slate-800 rounded-full" />
                </div>

              </div>
            </div>
          ) : (
            /* SOURCE FILE PREVIEW OF SELECTED SCREEN INSIDE SMARTPHONE CONTAINER COVERAGE */
            <div id="phone-source-content" className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between aspect-[9/18.5] max-w-[370px]">
              <div className="flex-1 flex flex-col overflow-hidden">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2 mb-3">
                  <div className="flex items-center gap-1.5 text-xs text-blue-400 font-bold font-mono">
                    <FileCode className="w-4 h-4 text-blue-500" />
                    <span>app/{emulatorScreen}.tsx</span>
                  </div>
                  <button
                    className="text-[10px] bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold px-2 py-0.5 rounded border border-slate-700/60 transition-all"
                    onClick={() => {
                      const file = EXPO_MOCK_CODE.find(f => f.name === `app/${emulatorScreen}.tsx`);
                      if (file) {
                        navigator.clipboard.writeText(file.code);
                        alert('Copied source code to clipboard!');
                      }
                    }}
                  >
                    Copy
                  </button>
                </div>
                
                <div className="flex-1 overflow-auto text-[10.5px] font-mono leading-relaxed text-slate-300 bg-slate-950 p-2 rounded select-text scrollbar-thin">
                  <pre>
                    {EXPO_MOCK_CODE.find(f => f.name === `app/${emulatorScreen}.tsx`)?.code || 'Source unavailable.'}
                  </pre>
                </div>
              </div>

              {/* Pedological advice card about selected page */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3.5 mt-4">
                <span className="text-[9.5px] text-amber-500 font-black uppercase tracking-wider block mb-1">
                  💡 Study Checklist Note:
                </span>
                <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                  {EXPO_MOCK_CODE.find(f => f.name === `app/${emulatorScreen}.tsx`)?.description || 'Active page source.'}
                </p>
              </div>
            </div>
          )}

          {/* Quick Emulator Navigate Selector Drawer */}
          <div className="w-full max-w-[375px] bg-slate-950 border border-slate-800/85 p-3 rounded-2xl">
            <span className="text-[10px] uppercase font-black text-slate-500 tracking-wider block mb-2 px-1 text-center">
              Direct Route Jumper Link
            </span>
            <div className="grid grid-cols-4 gap-1">
              {['Page001', 'Page002', 'Page003', 'Page004', 'Page005', 'Page006', 'Page007'].map((pg) => {
                const isActive = emulatorScreen === pg;
                return (
                  <button
                    key={pg}
                    className={`text-[10px] font-mono font-bold py-1.5 rounded bg-slate-900 border transition-all ${isActive ? 'bg-blue-600/10 border-blue-500 text-blue-400 shadow-sm' : 'border-slate-800 text-slate-500 hover:text-white'}`}
                    onClick={() => handlePageChange(pg as any)}
                  >
                    {pg}
                  </button>
                );
              })}
              <button
                className="text-[10px] bg-amber-600/10 text-amber-400 border border-amber-500/40 hover:bg-amber-600/20 py-1.5 rounded font-mono font-bold"
                onClick={executeManualSplashRestart}
              >
                🔄 Boot
              </button>
            </div>
          </div>

        </section>

        {/* RIGHT COLUMN: CORE WORKSPACE & STUDY CENTER (Span 7) */}
        <section id="workspace-column" className="lg:col-span-7 flex flex-col bg-slate-950/40 border border-slate-800 rounded-3xl overflow-hidden shadow-sm h-full items-stretch">
          
          {/* Main workspace switching header navigation tabs */}
          <div className="border-b border-slate-800 bg-slate-950/60 p-3 px-4 flex items-center justify-between gap-3 overflow-x-auto">
            <div className="flex bg-slate-900/60 p-1 rounded-xl border border-slate-800 max-w-full overflow-x-auto scrollbar-none">
              
              <button
                id="tab-blueprint"
                onClick={() => setActiveTab('blueprint')}
                className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg transition-all ${activeTab === 'blueprint' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <Layers className="w-3.5 h-3.5" />
                Blueprint
              </button>

              <button
                id="tab-lab"
                onClick={() => setActiveTab('lab')}
                className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg transition-all ${activeTab === 'lab' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                Component Lab
              </button>

              <button
                id="tab-db"
                onClick={() => setActiveTab('db')}
                className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg transition-all ${activeTab === 'db' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <Database className="w-3.5 h-3.5" />
                SQL Grid
              </button>

              <button
                id="tab-sqlite"
                onClick={() => setActiveTab('sqlite')}
                className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg transition-all ${activeTab === 'sqlite' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                SQLite Lens
              </button>

              <button
                id="tab-api"
                onClick={() => setActiveTab('api')}
                className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg transition-all ${activeTab === 'api' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <Terminal className="w-3.5 h-3.5" />
                Router API Trace
              </button>

              <button
                id="tab-admin"
                onClick={() => setActiveTab('admin')}
                className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg transition-all ${activeTab === 'admin' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Audit Logs
              </button>

              <button
                id="tab-gemini"
                onClick={() => setActiveTab('gemini')}
                className={`flex items-center gap-2 text-xs font-bold px-3 py-2 rounded-lg transition-all ${activeTab === 'gemini' ? 'bg-blue-600 text-white animate-pulse' : 'text-slate-400 hover:text-white'}`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Ask Gemini SDK
              </button>

            </div>
          </div>

          {/* ACTIVE TAB CONTENT WINDOW */}
          <div className="flex-1 p-6 overflow-y-auto text-slate-200" style={{ minHeight: '440px' }}>
            
            {/* TAB 1: BLUEPRINT AND CODE BROWSER */}
            {activeTab === 'blueprint' && (
              <div id="content-blueprint" className="space-y-6">
                
                <div>
                  <h3 className="text-xl font-extrabold text-white">Full-Stack Application Blueprint</h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Inspect the fully structured Expo Go (SDK 54) layout workspace schemas. Select any template file to inspect styling, AsyncStorage caching structures, and SQL configurations in full.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                  
                  {/* Left inner tree selector span 4 */}
                  <div className="md:col-span-5 bg-slate-950/60 border border-slate-800 rounded-xl p-3 flex flex-col gap-2.5 max-h-[440px] overflow-y-auto">
                    
                    {/* Search file tree */}
                    <div className="relative">
                      <Search className="absolute left-2.5 top-2 w-3.5 h-3.5 text-slate-500" />
                      <input
                        type="text"
                        placeholder="Search file trees..."
                        className="w-full text-xs bg-slate-900 border border-slate-800 pl-8 pr-3 py-1.5 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                        value={searchQuery}
                        onChange={e => setSearchQuery(e.target.value)}
                      />
                    </div>

                    {/* File tree categorizations */}
                    {(['Pages', 'Components', 'Local Storage', 'Backend API', 'Database Schema'] as const).map(cat => {
                      const files = EXPO_MOCK_CODE.filter(f => f.category === cat && f.name.toLowerCase().includes(searchQuery.toLowerCase()));
                      if (files.length === 0) return null;
                      return (
                        <div key={cat} className="space-y-1">
                          <span className="text-[9px] uppercase font-extrabold text-slate-500 block px-1 tracking-wider mt-1">{cat}</span>
                          {files.map(file => {
                            const isSel = selectedFile.name === file.name;
                            return (
                              <button
                                key={file.name}
                                className={`w-full text-left font-mono text-[11px] font-bold p-1.5 px-2.5 rounded-lg flex items-center gap-2 transition-all ${isSel ? 'bg-blue-600/15 border border-blue-500/30 text-blue-400' : 'text-slate-400 hover:text-white border border-transparent'}`}
                                onClick={() => setSelectedFile(file)}
                              >
                                <FileCode className="w-3 h-3 flex-shrink-0" />
                                <span className="truncate">{file.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      );
                    })}

                  </div>

                  {/* Right inner code inspector span 7 */}
                  <div className="md:col-span-7 flex flex-col gap-3.5 overflow-hidden">
                    
                    <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-4 flex-1 flex flex-col max-h-[340px] overflow-hidden">
                      <div className="flex justify-between items-center border-b border-slate-850 pb-2 mb-3">
                        <span className="text-xs text-white uppercase font-black tracking-widest">{selectedFile.name} Source</span>
                        <button
                          className="bg-slate-900 hover:bg-slate-800 text-slate-300 text-[10.5px] font-bold px-2 py-0.5 rounded border border-slate-700/60"
                          onClick={() => {
                            navigator.clipboard.writeText(selectedFile.code);
                            alert('Copied to clipboard!');
                          }}
                        >
                          Copy
                        </button>
                      </div>
                      <div className="flex-1 overflow-auto bg-slate-950/50 p-2.5 rounded text-[11px] font-mono leading-relaxed text-slate-300 select-text">
                        <pre>{selectedFile.code}</pre>
                      </div>
                    </div>

                    {/* Learn note underneath */}
                    <div id="blue-note" className="bg-blue-500/5 border border-blue-500/20 rounded-xl p-4 flex gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-600/10 flex items-center justify-center flex-shrink-0 text-blue-400 text-lg font-bold">
                        ℹ️
                      </div>
                      <div>
                        <span className="text-xs text-white font-black uppercase tracking-wider block mb-1">
                          Architectural Concept:
                        </span>
                        <p className="text-[11.5px] text-slate-400 leading-relaxed">
                          {selectedFile.description}
                        </p>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            )}

            {/* TAB 2: COMPONENT PLAYGROUND */}
            {activeTab === 'lab' && (
              <div id="content-lab" className="space-y-6">
                
                <div>
                  <h3 className="text-xl font-extrabold text-white">"Firm" Component Studio Playground</h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Examine the individual customized UI elements (Firm001 - Firm007). In Expo Go SDK 54, custom visual elements represent standardized layout units mapping and syncing user inputs.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                  
                  {/* Selector & Props editor span 5 */}
                  <div className="md:col-span-5 bg-slate-900/40 border border-slate-800 rounded-2xl p-4 space-y-4">
                    
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block mb-1.5">Select Components</label>
                      <select
                        value={labSelectedComponent}
                        onChange={e => setLabSelectedComponent(e.target.value)}
                        className="w-full text-xs bg-slate-950 border border-slate-800 p-2 rounded-lg text-white"
                      >
                        <option value="Firm001">Firm001 (Splash Loader Block)</option>
                        <option value="Firm002">Firm002 (Auth Layout Card)</option>
                        <option value="Firm003">Firm003 (Hub Grid Navigate Cards)</option>
                        <option value="Firm004">Firm004 (Reaction Gaming HUD)</option>
                        <option value="Firm005">Firm005 (Chat message bubble alignments)</option>
                        <option value="Firm006">Firm006 (Schedule Milestone Cell)</option>
                        <option value="Firm007">Firm007 (Avatar Profile display block)</option>
                      </select>
                    </div>

                    <div className="border-t border-slate-80
                    0/60 pt-3.5 space-y-3.5">
                      <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">Modify Component Props</span>
                      
                      {/* Interactive form props builder depending on choices */}
                      {labSelectedComponent === 'Firm001' && (
                        <>
                          <div>
                            <label className="text-[10.5px] text-slate-400 block mb-1">Splash Heading</label>
                            <input
                              type="text"
                              className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                              value={labHeading}
                              onChange={e => setLabHeading(e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="text-[10.5px] text-slate-400 block mb-1">Subtext Info</label>
                            <input
                              type="text"
                              className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                              value={labSubtext}
                              onChange={e => setLabSubtext(e.target.value)}
                            />
                          </div>
                        </>
                      )}

                      {labSelectedComponent === 'Firm003' && (
                        <>
                          <div>
                            <label className="text-[10.5px] text-slate-400 block mb-1">Target Card Title</label>
                            <input
                              type="text"
                              className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                              value={labHeading}
                              onChange={e => setLabHeading(e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="text-[10.5px] text-slate-400 block mb-1">Subtext description</label>
                            <input
                              type="text"
                              className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                              value={labSubtext}
                              onChange={e => setLabSubtext(e.target.value)}
                            />
                          </div>
                        </>
                      )}

                      {labSelectedComponent === 'Firm004' && (
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="text-[10.5px] text-slate-400 block mb-1">Accumulated score</label>
                            <input
                              type="number"
                              className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                              value={labScore}
                              onChange={e => setLabScore(Number(e.target.value))}
                            />
                          </div>
                          <div>
                            <label className="text-[10.5px] text-slate-400 block mb-1">Stage level</label>
                            <input
                              type="number"
                              className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                              value={labLevel}
                              onChange={e => setLabLevel(Number(e.target.value))}
                            />
                          </div>
                        </div>
                      )}

                      {labSelectedComponent === 'Firm005' && (
                        <div>
                          <label className="text-[10.5px] text-slate-400 block mb-1">Simulated chat text</label>
                          <textarea
                            className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded h-16"
                            value={labHeading}
                            onChange={e => setLabHeading(e.target.value)}
                          />
                        </div>
                      )}

                      {labSelectedComponent === 'Firm006' && (
                        <>
                          <div>
                            <label className="text-[10.5px] text-slate-400 block mb-1">Plan Title</label>
                            <input
                              type="text"
                              className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                              value={labHeading}
                              onChange={e => setLabHeading(e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="text-[10.5px] text-slate-400 block mb-1">Description</label>
                            <input
                              type="text"
                              className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                              value={labSubtext}
                              onChange={e => setLabSubtext(e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="text-[10.5px] text-slate-400 block mb-1">Execution Status</label>
                            <select
                              className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                              value={labStatus}
                              onChange={e => setLabStatus(e.target.value as any)}
                            >
                              <option value="active">Active</option>
                              <option value="completed">Completed</option>
                            </select>
                          </div>
                        </>
                      )}

                      {labSelectedComponent === 'Firm007' && (
                        <>
                          <div>
                            <label className="text-[10.5px] text-slate-400 block mb-1">Student bio statement</label>
                            <textarea
                              className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded h-16"
                              value={labSubtext}
                              onChange={e => setLabSubtext(e.target.value)}
                            />
                          </div>
                        </>
                      )}

                    </div>

                  </div>

                  {/* Render playground visualization span 7 */}
                  <div className="md:col-span-7 flex flex-col gap-4">
                    
                    {/* Visual box panel */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-center items-center min-h-[180px] relative">
                      <span className="text-[10px] text-slate-500 uppercase tracking-widest font-black absolute top-3 left-4">Isolated Visual Render: {labSelectedComponent}</span>
                      
                      {/* Render custom Web duplicates of Native components according to selection */}
                      <div className="w-full max-w-[340px]">
                        {labSelectedComponent === 'Firm001' && (
                          <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl text-center relative">
                            <span className="text-[8.5px] text-blue-400 font-extrabold uppercase font-mono tracking-wider block mb-1">Firm001 Splash header</span>
                            <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mx-auto mb-2 animate-ping" />
                            <h4 className="text-base font-black text-white">{labHeading}</h4>
                            <p className="text-[11px] text-slate-400 mt-1">{labSubtext}</p>
                          </div>
                        )}

                        {labSelectedComponent === 'Firm002' && (
                          <div className="bg-slate-950 border border-slate-800 p-6 rounded-xl space-y-3">
                            <span className="text-[8.5px] text-emerald-400 font-extrabold uppercase block mb-1 tracking-wider font-mono">Firm002 Auth Form Card</span>
                            <div className="space-y-1.5 text-left text-xs text-slate-400 block">
                              <span>Account Email Address:</span>
                              <div className="bg-slate-900 border border-slate-800 p-2 rounded text-slate-200">firm@gmail.com</div>
                            </div>
                            <div className="space-y-1.5 text-left text-xs text-slate-400 block">
                              <span>Hashed Secret Lock:</span>
                              <div className="bg-slate-900 border border-slate-800 p-2 rounded text-slate-400">•••••••••••••••</div>
                            </div>
                            <button className="w-full bg-blue-600 text-white font-bold py-2 rounded text-xs">CREATE REGISTER</button>
                          </div>
                        )}

                        {labSelectedComponent === 'Firm003' && (
                          <div className="bg-slate-950 border border-slate-800 hover:border-slate-700 p-4 rounded-xl flex justify-between items-center transition-all">
                            <div className="flex items-center gap-3">
                              <span className="text-xl">🎮</span>
                              <div>
                                <h4 className="text-xs font-black text-white">{labHeading}</h4>
                                <p className="text-[10px] text-slate-500">{labSubtext}</p>
                              </div>
                            </div>
                            <span className="text-[9px] bg-blue-500/10 border border-blue-500/30 text-blue-400 font-mono px-1.5 py-0.5 rounded font-extrabold">SDK 54</span>
                          </div>
                        )}

                        {labSelectedComponent === 'Firm004' && (
                          <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl space-y-4">
                            <div className="flex justify-between items-center">
                              <div>
                                <span className="text-[9px] text-slate-500 uppercase block font-bold">REACTION STAGE</span>
                                <span className="text-base font-extrabold text-blue-400">LVL {labLevel}</span>
                              </div>
                              <div className="text-right">
                                <span className="text-[9px] text-slate-500 uppercase block font-bold">DEPOSITED SCORE</span>
                                <span className="text-base font-extrabold text-emerald-400">{labScore} PTS</span>
                              </div>
                            </div>
                            <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                              <div className="bg-emerald-500 h-full w-[65%]" />
                            </div>
                            <button className="w-full bg-emerald-600 font-bold py-2 rounded text-xs text-white">🔒 AUDIT SYNCED REGISTER</button>
                          </div>
                        )}

                        {labSelectedComponent === 'Firm005' && (
                          <div className="bg-slate-950 border border-slate-850 p-4 rounded-xl space-y-2">
                            <div className="flex flex-col items-start max-w-[85%]">
                              <span className="text-[8.5px] uppercase font-bold text-slate-500 mb-0.5">Architect-Bot</span>
                              <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl rounded-tl-none text-[11.5px] text-slate-200 leading-relaxed">
                                {labHeading}
                              </div>
                            </div>
                          </div>
                        )}

                        {labSelectedComponent === 'Firm006' && (
                          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex justify-between items-center transition-all">
                            <div className="flex items-center gap-3">
                              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${labStatus === 'completed' ? 'bg-emerald-500 border-emerald-400 text-white' : 'border-slate-600'}`}>
                                {labStatus === 'completed' && <span className="text-[9px]">✓</span>}
                              </div>
                              <div>
                                <h4 className={`text-xs font-bold leading-tight ${labStatus === 'completed' ? 'line-through text-slate-500' : 'text-white'}`}>{labHeading}</h4>
                                <p className="text-[9px] text-slate-500 leading-tight mt-0.5">{labSubtext}</p>
                              </div>
                            </div>
                            <span>✕</span>
                          </div>
                        )}

                        {labSelectedComponent === 'Firm007' && (
                          <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl text-center space-y-4">
                            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center font-bold text-lg text-white mx-auto">F</div>
                            <div>
                              <h4 className="text-xs font-black text-white">Firm Navakoon</h4>
                              <p className="text-[10px] text-slate-500 mt-1">firmnavakoon2548@gmail.com</p>
                            </div>
                            <div className="text-left text-xs bg-slate-900 border border-slate-850 p-3 rounded-lg leading-relaxed text-slate-400 select-all">
                              {labSubtext}
                            </div>
                          </div>
                        )}

                      </div>

                    </div>

                    {/* Code Reference of Component */}
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4">
                      <div className="flex justify-between items-center pb-2 border-b border-slate-850 mb-3 text-xs uppercase font-extrabold text-slate-500">
                        <span>👩‍💻 TypeScript Native Component {labSelectedComponent}.tsx</span>
                        <button
                          className="bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold px-2 py-0.5 rounded border border-slate-700/60 font-mono scale-95"
                          onClick={() => {
                            const file = EXPO_MOCK_CODE.find(f => f.name === `components/${labSelectedComponent}.tsx`);
                            if (file) navigator.clipboard.writeText(file.code);
                            alert('Copied to clipboard!');
                          }}
                        >
                          Copy
                        </button>
                      </div>
                      <div className="max-h-[160px] overflow-auto bg-slate-950/20 text-[10px] font-mono leading-relaxed text-slate-400 select-all scrollbar-thin">
                        <pre>
                          {EXPO_MOCK_CODE.find(f => f.name === `components/${labSelectedComponent}.tsx`)?.code || 'Unavailable.'}
                        </pre>
                      </div>
                    </div>

                  </div>

                </div>

              </div>
            )}

            {/* TAB 3: 9 SQL TABLES EXPLORER */}
            {activeTab === 'db' && (
              <div id="content-db" className="space-y-6">
                
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div>
                    <h3 className="text-xl font-extrabold text-white">Live SQL Relational Tables</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Explore the contents of the 9 requested database SQL tables in real-time.</p>
                  </div>
                  <button
                    className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 text-xs font-bold px-3 py-2 flex items-center gap-1.5 rounded-xl self-start"
                    onClick={() => {
                      dbStore.resetSeed();
                      alert('Database tables restored to default seed values.');
                    }}
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-blue-500" />
                    Reset Tables Seed
                  </button>
                </div>

                {/* Table selecting grid tab */}
                <div className="bg-slate-900/60 p-2 border border-slate-800 rounded-xl grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-1 text-center font-mono text-[9.5px] font-bold text-slate-400">
                  {(['users', 'profiles', 'games', 'gameScores', 'chats', 'plans', 'notifications', 'userActivities', 'adminLogs'] as const).map(tab => {
                    const isSel = selectedTable === tab;
                    return (
                      <button
                        key={tab}
                        className={`py-1.5 rounded-lg transition-all ${isSel ? 'bg-blue-600 text-white shadow-sm' : 'hover:text-white hover:bg-slate-950/40'}`}
                        onClick={() => setSelectedTable(tab)}
                      >
                        {tab} ({dbState[tab].length})
                      </button>
                    );
                  })}
                </div>

                {/* Database Table view grid */}
                <div className="bg-slate-955 border border-slate-800 bg-slate-950/80 rounded-2xl overflow-hidden flex flex-col max-h-[350px]">
                  <div className="overflow-x-auto select-text scrollbar-thin">
                    
                    {/* USERS TABLE */}
                    {selectedTable === 'users' && (
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                            <th className="p-3">id (PK)</th>
                            <th className="p-3">email</th>
                            <th className="p-3">password_hash</th>
                            <th className="p-3">role</th>
                            <th className="p-3">login_count</th>
                            <th className="p-3">created_at</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                          {dbState.users.map(row => (
                            <tr key={row.id} className="hover:bg-slate-900/40">
                              <td className="p-3 text-blue-400">{row.id}</td>
                              <td className="p-3 font-sans text-white">{row.email}</td>
                              <td className="p-3 text-slate-600 text-[10px] truncate max-w-[120px]">{row.password_hash}</td>
                              <td className="p-3">
                                <span className={`px-1.5 py-0.5 rounded text-[9.5px] font-black uppercase ${row.role === 'admin' ? 'bg-amber-600/20 text-amber-500' : 'bg-slate-800 text-slate-400'}`}>
                                  {row.role}
                                </span>
                              </td>
                              <td className="p-3 font-extrabold text-blue-300">{row.login_count}</td>
                              <td className="p-3 text-[10px] text-slate-500">{new Date(row.created_at).toLocaleDateString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}

                    {/* PROFILES TABLE */}
                    {selectedTable === 'profiles' && (
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                            <th className="p-3">user_id (PK/FK)</th>
                            <th className="p-3">display_name</th>
                            <th className="p-3">nationality</th>
                            <th className="p-3">skills[]</th>
                            <th className="p-3">bio</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                          {dbState.profiles.map(row => (
                            <tr key={row.user_id} className="hover:bg-slate-900/40">
                              <td className="p-3 text-blue-400">{row.user_id}</td>
                              <td className="p-3 font-sans font-black text-white">{row.display_name}</td>
                              <td className="p-3 text-slate-200">🇹🇭 {row.nationality}</td>
                              <td className="p-3">
                                <div className="flex gap-1 flex-wrap">
                                  {row.skills?.map((s,i) => (
                                    <span key={i} className="bg-slate-800 text-[9px] px-1 py-0.5 rounded text-blue-400">{s}</span>
                                  ))}
                                </div>
                              </td>
                              <td className="p-3 font-sans text-slate-500 text-[10.5px] truncate max-w-[140px]">{row.bio || 'Empty bio'}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}

                    {/* GAME TABLE */}
                    {selectedTable === 'games' && (
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                            <th className="p-3">game_id (PK)</th>
                            <th className="p-3">game_name</th>
                            <th className="p-3">description</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                          {dbState.games.map(row => (
                            <tr key={row.game_id} className="hover:bg-slate-900/40">
                              <td className="p-3 text-blue-400">{row.game_id}</td>
                              <td className="p-3 font-sans font-bold text-white">{row.game_name}</td>
                              <td className="p-3 font-sans text-slate-400">{row.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}

                    {/* GAMESCORES TABLE */}
                    {selectedTable === 'gameScores' && (
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                            <th className="p-3">score_id (PK)</th>
                            <th className="p-3">user_id (FK)</th>
                            <th className="p-3">game_id</th>
                            <th className="p-3">score</th>
                            <th className="p-3">level</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                          {dbState.gameScores.map(row => (
                            <tr key={row.score_id} className="hover:bg-slate-900/40">
                              <td className="p-3 text-slate-500">{row.score_id}</td>
                              <td className="p-3 text-blue-400">{row.user_id}</td>
                              <td className="p-3 text-slate-400">{row.game_id}</td>
                              <td className="p-3 font-extrabold text-emerald-400">{row.score} pts</td>
                              <td className="p-3 font-bold text-blue-400">lvl {row.level}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}

                    {/* CHATS TABLE */}
                    {selectedTable === 'chats' && (
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                            <th className="p-3">message_id (PK)</th>
                            <th className="p-3">sender_id</th>
                            <th className="p-3">receiver_id</th>
                            <th className="p-3">message</th>
                            <th className="p-3">created_at</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                          {dbState.chats.map(row => (
                            <tr key={row.message_id} className="hover:bg-slate-900/40">
                              <td className="p-3 text-slate-500">{row.message_id}</td>
                              <td className="p-3 text-blue-400">{row.sender_id}</td>
                              <td className="p-3 text-slate-400">{row.receiver_id}</td>
                              <td className="p-3 font-sans text-white font-medium max-w-[200px] truncate">{row.message}</td>
                              <td className="p-3 text-[10px] text-slate-500">{new Date(row.created_at).toLocaleTimeString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}

                    {/* PLANS TABLE */}
                    {selectedTable === 'plans' && (
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                            <th className="p-3">plan_id (PK)</th>
                            <th className="p-3">user_id (FK)</th>
                            <th className="p-3">title</th>
                            <th className="p-3">description</th>
                            <th className="p-3">status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                          {dbState.plans.map(row => (
                            <tr key={row.plan_id} className="hover:bg-slate-900/40 font-bold">
                              <td className="p-3 text-slate-500">{row.plan_id}</td>
                              <td className="p-3 text-blue-400">{row.user_id}</td>
                              <td className="p-3 font-sans text-white">{row.title}</td>
                              <td className="p-3 font-sans text-slate-500 text-[10px]">{row.description}</td>
                              <td className="p-3">
                                <span className={`px-1.5 py-0.5 rounded text-[9.5px] ${row.status === 'completed' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-slate-800 text-slate-400'}`}>
                                  {row.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}

                    {/* NOTIFICATIONS TABLE */}
                    {selectedTable === 'notifications' && (
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                            <th className="p-3">id</th>
                            <th className="p-3">user_id</th>
                            <th className="p-3">title</th>
                            <th className="p-3">is_read</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                          {dbState.notifications.map(row => (
                            <tr key={row.notification_id} className="hover:bg-slate-900/40">
                              <td className="p-3 text-slate-500">{row.notification_id}</td>
                              <td className="p-3 text-blue-400">{row.user_id}</td>
                              <td className="p-3 font-sans text-white font-medium">{row.title}</td>
                              <td className="p-3">
                                <span className={row.is_read ? 'text-slate-650' : 'text-emerald-400 font-black'}>
                                  {row.is_read ? 'READ' : 'UNREAD 📬'}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}

                    {/* USER ACTIVITIES */}
                    {selectedTable === 'userActivities' && (
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                            <th className="p-3">activity_id</th>
                            <th className="p-3">user_id</th>
                            <th className="p-3">login_time</th>
                            <th className="p-3">logout_time</th>
                            <th className="p-3">device</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                          {dbState.userActivities.map(row => (
                            <tr key={row.activity_id} className="hover:bg-slate-900/40">
                              <td className="p-3 text-slate-500">{row.activity_id}</td>
                              <td className="p-3 text-blue-400">{row.user_id}</td>
                              <td className="p-3 text-slate-400 text-[10.5px]">{new Date(row.login_time).toLocaleString()}</td>
                              <td className="p-3 text-slate-400 text-[10.5px]">
                                {row.logout_time ? new Date(row.logout_time).toLocaleString() : <Sparkles className="w-3 h-3 text-emerald-500 animate-spin inline" />}
                              </td>
                              <td className="p-3 text-white font-sans font-medium">{row.device_name}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}

                    {/* ADMIN AUDIT LOGS */}
                    {selectedTable === 'adminLogs' && (
                      <table className="w-full text-left text-xs border-collapse">
                        <thead>
                          <tr className="bg-slate-900 border-b border-slate-800 text-[10.5px] uppercase font-bold text-slate-500">
                            <th className="p-3">log_id</th>
                            <th className="p-3">admin_id</th>
                            <th className="p-3">action</th>
                            <th className="p-3">target_user_id</th>
                            <th className="p-3">created_at</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800 font-mono text-[11px] text-slate-300">
                          {dbState.adminLogs.map(row => (
                            <tr key={row.log_id} className="hover:bg-slate-900/40">
                              <td className="p-3 text-red-400">{row.log_id}</td>
                              <td className="p-3 text-slate-400">{row.admin_id}</td>
                              <td className="p-3 text-amber-500 font-black uppercase text-[10px]">{row.action}</td>
                              <td className="p-3 text-blue-300">{row.target_user_id}</td>
                              <td className="p-3 text-[10px] text-slate-500">{new Date(row.created_at).toLocaleTimeString()}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    )}

                  </div>
                </div>

                {/* SQL schema layout reference card */}
                <div className="bg-emerald-500/5 border border-emerald-500/25 rounded-2xl p-4 flex gap-3.5">
                  <div className="w-9 h-9 rounded-full bg-emerald-600/10 text-emerald-400 flex items-center justify-center flex-shrink-0 text-xl font-bold font-mono">
                    🗃️
                  </div>
                  <div>
                    <span className="text-xs text-white font-black uppercase block mb-1">Relational Database Context:</span>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Select table and interact with the physical device emulator on left side. Any state modification (login, gaming highscore submit, planner insertion) triggers live SQL Statements running behind the scenes.
                    </p>
                  </div>
                </div>

              </div>
            )}

            {/* TAB SQLite: SQL SCHEMAS & INTERACTIVE QUERY ENGINE */}
            {activeTab === 'sqlite' && (
              <div id="content-sqlite" className="space-y-6">
                
                {/* Header overview block */}
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3">
                  <div>
                    <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                      <Terminal className="w-5 h-5 text-blue-400" />
                      SQLite Database Console & ER Diagrams
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Visualize the internal relational metadata schema structure and test direct SQL query mutations synchronously against the database.
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      id="btn-export-sqlite-schema"
                      className="bg-blue-600 hover:bg-blue-500 border border-blue-700/50 text-white text-xs font-bold px-3 py-2 flex items-center gap-1.5 rounded-xl cursor-pointer transition-all duration-200 shadow-md hover:shadow-blue-500/10"
                      onClick={exportSchemaToPNG}
                    >
                      <Download className="w-3.5 h-3.5 text-white animate-pulse" />
                      Export Schema PNG
                    </button>
                    <button
                      className="bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 text-xs font-bold px-3 py-2 flex items-center gap-1.5 rounded-xl self-start cursor-pointer transition-all duration-200"
                      onClick={() => {
                        dbStore.resetSeed();
                        handleSqliteExecute('SELECT * FROM users LIMIT 3;');
                        alert('SQLite memory restored to preloaded seeds and result table refreshed.');
                      }}
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-blue-500" />
                      Reset SQLite Data
                    </button>
                  </div>
                </div>

                {/* Section 1: INTERACTIVE ENTITY RELATIONSHIP CARD DIAGRAM */}
                <div className="bg-slate-900/40 p-4 rounded-2xl border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-xs uppercase font-black text-slate-400 tracking-wider">
                        Interactive Schema Entity-Relationship Diagrams
                      </h4>
                      <p className="text-[10px] text-slate-500">
                        Hover over a table to highlight relational constraints and click any column/card to automatically load its query templates.
                      </p>
                    </div>
                    {hoveredSchemaTable && (
                      <span className="text-[10px] font-mono text-blue-400 bg-blue-500/10 border border-blue-500/20 px-2.5 py-1 rounded-full">
                        Active relationships: users ➜ {hoveredSchemaTable}
                      </span>
                    )}
                  </div>

                  {/* Schema layout split by domains */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    {/* Domain Group 1 */}
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase font-black text-slate-550 block border-b border-slate-850 pb-1">Core Identity Group</span>
                      
                      {/* USER TABLE SCHEMA CARD */}
                      <div
                        onMouseEnter={() => setHoveredSchemaTable('users')}
                        onMouseLeave={() => setHoveredSchemaTable(null)}
                        className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                          hoveredSchemaTable === 'users' 
                            ? 'border-blue-500 ring-1 ring-blue-500/40 shadow-blue-500/10' 
                            : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
                        }`}
                        onClick={() => {
                          setSqliteQuery('SELECT * FROM users;');
                          handleSqliteExecute('SELECT * FROM users;');
                        }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-black text-white font-mono flex items-center gap-1">Users <span className="text-[9px] text-slate-500 font-sans font-normal">(9 cols)</span></span>
                          <span className="text-[8px] bg-blue-600/15 text-blue-400 font-extrabold uppercase px-1 rounded">Identity</span>
                        </div>
                        <div className="text-[10px] font-mono space-y-1 text-slate-400">
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400 font-bold">id (id)</span><span>TEXT (PK)</span></div>
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span>email</span><span>TEXT</span></div>
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-slate-500 font-sans">password_hash</span><span>TEXT</span></div>
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span>role</span><span>TEXT</span></div>
                          <div className="flex justify-between"><span>login_count</span><span>INTEGER</span></div>
                        </div>
                      </div>

                      {/* PROFILES TABLE SCHEMA CARD */}
                      <div
                        onMouseEnter={() => setHoveredSchemaTable('profiles')}
                        onMouseLeave={() => setHoveredSchemaTable(null)}
                        className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                          hoveredSchemaTable === 'profiles' 
                            ? 'border-blue-500 ring-1 ring-blue-500/40 shadow-blue-500/10' 
                            : hoveredSchemaTable === 'users' ? 'border-blue-500/50 border-dashed animate-pulse ring-1 ring-blue-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
                        }`}
                        onClick={() => {
                          setSqliteQuery("SELECT * FROM profiles WHERE nationality = 'Thai';");
                          handleSqliteExecute("SELECT * FROM profiles WHERE nationality = 'Thai';");
                        }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-black text-white font-mono flex items-center gap-1">Profiles</span>
                          <span className="text-[8px] bg-blue-600/15 text-blue-400 font-extrabold uppercase px-1 rounded">Profile</span>
                        </div>
                        <div className="text-[10px] font-mono space-y-1 text-slate-400">
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400 font-bold">user_id</span><span>TEXT (PK/FK)</span></div>
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span>display_name</span><span>TEXT</span></div>
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span>nationality</span><span>TEXT</span></div>
                          <div className="flex justify-between"><span>skills (array)</span><span>TEXT</span></div>
                        </div>
                      </div>

                    </div>

                    {/* Domain Group 2 */}
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase font-black text-slate-550 block border-b border-slate-850 pb-1">Activity & Interactions</span>
                      
                      {/* PLANS SCHEMA CARD */}
                      <div
                        onMouseEnter={() => setHoveredSchemaTable('plans')}
                        onMouseLeave={() => setHoveredSchemaTable(null)}
                        className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                          hoveredSchemaTable === 'plans' 
                            ? 'border-emerald-500 ring-1 ring-emerald-500/40 shadow-emerald-500/10' 
                            : hoveredSchemaTable === 'users' ? 'border-blue-500/50 border-dashed animate-pulse ring-1 ring-blue-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
                        }`}
                        onClick={() => {
                          setSqliteQuery("SELECT * FROM plans WHERE status = 'active';");
                          handleSqliteExecute("SELECT * FROM plans WHERE status = 'active';");
                        }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-black text-white font-mono flex items-center gap-1">Plans</span>
                          <span className="text-[8px] bg-emerald-600/15 text-emerald-400 font-extrabold uppercase px-1 rounded">Planner</span>
                        </div>
                        <div className="text-[10px] font-mono space-y-1 text-slate-400">
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-emerald-400 font-bold">plan_id</span><span>INTEGER (PK)</span></div>
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400">user_id</span><span>TEXT (FK)</span></div>
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span>title</span><span>TEXT</span></div>
                          <div className="flex justify-between"><span>status</span><span>TEXT</span></div>
                        </div>
                      </div>

                      {/* CHATS SCHEMA CARD */}
                      <div
                        onMouseEnter={() => setHoveredSchemaTable('chats')}
                        onMouseLeave={() => setHoveredSchemaTable(null)}
                        className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                          hoveredSchemaTable === 'chats' 
                            ? 'border-emerald-500 ring-1 ring-emerald-500/40 shadow-emerald-500/10' 
                            : hoveredSchemaTable === 'users' ? 'border-blue-500/50 border-dashed animate-pulse ring-1 ring-blue-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
                        }`}
                        onClick={() => {
                          setSqliteQuery("SELECT message_id, message, created_at FROM chats;");
                          handleSqliteExecute("SELECT message_id, message, created_at FROM chats;");
                        }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-black text-white font-mono flex items-center gap-1">Chats</span>
                          <span className="text-[8px] bg-emerald-600/15 text-emerald-400 font-extrabold uppercase px-1 rounded">Messages</span>
                        </div>
                        <div className="text-[10px] font-mono space-y-1 text-slate-400">
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-emerald-400 font-bold">message_id</span><span>TEXT (PK)</span></div>
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400">sender_id</span><span>TEXT (FK)</span></div>
                          <div className="flex justify-between"><span>message</span><span>TEXT</span></div>
                        </div>
                      </div>

                      {/* USER ACTIVITIES SCHEMA CARD */}
                      <div
                        onMouseEnter={() => setHoveredSchemaTable('userActivities')}
                        onMouseLeave={() => setHoveredSchemaTable(null)}
                        className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                          hoveredSchemaTable === 'userActivities' 
                            ? 'border-emerald-500 ring-1 ring-emerald-500/40 shadow-emerald-500/10' 
                            : hoveredSchemaTable === 'users' ? 'border-blue-500/50 border-dashed animate-pulse ring-1 ring-blue-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
                        }`}
                        onClick={() => {
                          setSqliteQuery("SELECT * FROM userActivities ORDER BY activity_id DESC;");
                          handleSqliteExecute("SELECT * FROM userActivities ORDER BY activity_id DESC;");
                        }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-black text-white font-mono flex items-center gap-1">UserActivities</span>
                          <span className="text-[8px] bg-emerald-600/15 text-emerald-400 font-extrabold uppercase px-1 rounded">Audits</span>
                        </div>
                        <div className="text-[10px] font-mono space-y-1 text-slate-400">
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-emerald-400 font-bold">activity_id</span><span>INTEGER (PK)</span></div>
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400">user_id</span><span>TEXT (FK)</span></div>
                          <div className="flex justify-between"><span>device_name</span><span>TEXT</span></div>
                        </div>
                      </div>

                    </div>

                    {/* Domain Group 3 */}
                    <div className="space-y-3">
                      <span className="text-[10px] uppercase font-black text-slate-550 block border-b border-slate-850 pb-1">Leaderboards & Controls</span>
                      
                      {/* GAMES SCHEMA CARD */}
                      <div
                        onMouseEnter={() => setHoveredSchemaTable('games')}
                        onMouseLeave={() => setHoveredSchemaTable(null)}
                        className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                          hoveredSchemaTable === 'games' 
                            ? 'border-rose-500 ring-1 ring-rose-500/40 shadow-rose-500/10' 
                            : hoveredSchemaTable === 'gameScores' ? 'border-rose-500/50 border-dashed animate-pulse ring-1 ring-rose-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
                        }`}
                        onClick={() => {
                          setSqliteQuery("SELECT * FROM games;");
                          handleSqliteExecute("SELECT * FROM games;");
                        }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-black text-white font-mono flex items-center gap-1">Games</span>
                          <span className="text-[8px] bg-rose-600/15 text-rose-400 font-extrabold uppercase px-1 rounded">Console</span>
                        </div>
                        <div className="text-[10px] font-mono space-y-1 text-slate-400">
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-rose-400 font-bold">game_id</span><span>TEXT (PK)</span></div>
                          <div className="flex justify-between text-slate-400"><span>game_name</span><span>TEXT</span></div>
                        </div>
                      </div>

                      {/* GAMESCORES SCHEMA CARD */}
                      <div
                        onMouseEnter={() => setHoveredSchemaTable('gameScores')}
                        onMouseLeave={() => setHoveredSchemaTable(null)}
                        className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                          hoveredSchemaTable === 'gameScores' 
                            ? 'border-rose-500 ring-1 ring-rose-500/40 shadow-rose-500/10' 
                            : hoveredSchemaTable === 'users' ? 'border-blue-500/50 border-dashed animate-pulse ring-1 ring-blue-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
                        }`}
                        onClick={() => {
                          setSqliteQuery("SELECT score_id, score, level FROM gameScores ORDER BY score DESC;");
                          handleSqliteExecute("SELECT score_id, score, level FROM gameScores ORDER BY score DESC;");
                        }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-black text-white font-mono flex items-center gap-1">GameScores</span>
                          <span className="text-[8px] bg-rose-600/15 text-rose-400 font-extrabold uppercase px-1 rounded">Scores</span>
                        </div>
                        <div className="text-[10px] font-mono space-y-1 text-slate-400">
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-rose-400 font-bold">score_id</span><span>INTEGER (PK)</span></div>
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400">user_id</span><span>TEXT (FK ➜ Users.id)</span></div>
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-rose-400">game_id</span><span>TEXT (FK ➜ Games)</span></div>
                          <div className="flex justify-between"><span>score</span><span>INTEGER</span></div>
                        </div>
                      </div>

                      {/* ADMIN LOGS SCHEMA CARD */}
                      <div
                        onMouseEnter={() => setHoveredSchemaTable('adminLogs')}
                        onMouseLeave={() => setHoveredSchemaTable(null)}
                        className={`transition-all p-3.5 rounded-xl border bg-slate-950/80 cursor-pointer ${
                          hoveredSchemaTable === 'adminLogs' 
                            ? 'border-rose-500 ring-1 ring-rose-500/40 shadow-rose-500/10' 
                            : hoveredSchemaTable === 'users' ? 'border-blue-500/50 border-dashed animate-pulse ring-1 ring-blue-500/20' : hoveredSchemaTable ? 'opacity-40 border-slate-900' : 'border-slate-850 hover:border-slate-750'
                        }`}
                        onClick={() => {
                          setSqliteQuery("SELECT * FROM adminLogs LIMIT 2;");
                          handleSqliteExecute("SELECT * FROM adminLogs LIMIT 2;");
                        }}
                      >
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-xs font-black text-white font-mono flex items-center gap-1">AdminLogs</span>
                          <span className="text-[8px] bg-rose-600/15 text-rose-400 font-extrabold uppercase px-1 rounded">Privileges</span>
                        </div>
                        <div className="text-[10px] font-mono space-y-1 text-slate-400">
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-rose-400 font-bold">log_id</span><span>INTEGER (PK)</span></div>
                          <div className="flex justify-between border-b border-slate-900/40 pb-0.5"><span className="text-blue-400">admin_id</span><span>TEXT (FK)</span></div>
                          <div className="flex justify-between"><span>action</span><span>TEXT</span></div>
                        </div>
                      </div>

                    </div>

                  </div>
                </div>

                {/* Section 2: SQLite QUERY RUNNER CONSOLE */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                  
                  {/* Left Console Input - span 5 */}
                  <div className="lg:col-span-5 bg-slate-900/40 p-4 border border-slate-800 rounded-2xl space-y-3.5">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-black tracking-widest text-slate-400">SQL Statement Input</span>
                      <span className="text-[9.5px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded font-mono border border-emerald-500/10">SQLite Engine</span>
                    </div>

                    <div className="space-y-1">
                      <textarea
                        className="w-full h-32 p-3 bg-slate-950 border border-slate-850 focus:border-blue-500 rounded-xl font-mono text-xs text-blue-300 focus:outline-none focus:ring-1 focus:ring-blue-500 select-text"
                        value={sqliteQuery}
                        onChange={(e) => setSqliteQuery(e.target.value)}
                        placeholder="Enter SQLite SELECT, UPDATE, INSERT or DELETE command;"
                      />
                    </div>

                    <button
                      className="w-full bg-blue-600 hover:bg-blue-700 transition font-bold py-2.5 rounded-xl text-xs text-white shadow-md flex items-center justify-center gap-2 cursor-pointer"
                      onClick={() => handleSqliteExecute()}
                    >
                      <Terminal className="w-3.5 h-3.5" />
                      Run SQL Statement
                    </button>

                    {/* Preloaded Template Snippets */}
                    <div className="space-y-2 pt-2 border-t border-slate-900">
                      <span className="text-[9.5px] uppercase font-black text-slate-500 block">Template Query runner presets:</span>
                      <div className="flex flex-col gap-1.5 font-mono text-[10px]">
                        
                        <button
                          className="bg-slate-950 hover:bg-slate-900 border border-slate-850 p-1.5 px-2.5 rounded text-left text-slate-350 hover:text-white truncate cursor-pointer"
                          onClick={() => {
                            const q = 'SELECT * FROM users;';
                            setSqliteQuery(q);
                            handleSqliteExecute(q);
                          }}
                        >
                          ⚡ SELECT * FROM users;
                        </button>

                        <button
                          className="bg-slate-950 hover:bg-slate-900 border border-slate-850 p-1.5 px-2.5 rounded text-left text-slate-350 hover:text-white truncate cursor-pointer"
                          onClick={() => {
                            const q = "SELECT display_name, nationality, skills FROM profiles WHERE nationality = 'Thai';";
                            setSqliteQuery(q);
                            handleSqliteExecute(q);
                          }}
                        >
                          ⚡ SELECT profiles WHERE nationality='Thai';
                        </button>

                        <button
                          className="bg-slate-950 hover:bg-slate-900 border border-slate-850 p-1.5 px-2.5 rounded text-left text-slate-350 hover:text-white truncate cursor-pointer"
                          onClick={() => {
                            const q = 'SELECT score, level FROM gameScores ORDER BY score DESC LIMIT 3;';
                            setSqliteQuery(q);
                            handleSqliteExecute(q);
                          }}
                        >
                          ⚡ SELECT gameScores LIMIT 3 ORDER score DESC;
                        </button>

                        <button
                          className="bg-slate-950 hover:bg-slate-900 border border-slate-850 p-1.5 px-2.5 rounded text-left text-slate-350 hover:text-white truncate cursor-pointer"
                          onClick={() => {
                            const q = 'SELECT chats.message_id, chats.message, profiles.display_name FROM chats JOIN profiles ON chats.sender_id = profiles.user_id;';
                            setSqliteQuery(q);
                            handleSqliteExecute(q);
                          }}
                        >
                          ⚡ JOIN (Chats + Profiles Relations);
                        </button>

                        <button
                          className="bg-slate-950 hover:bg-slate-900 border border-slate-850 p-1.5 px-2.5 rounded text-left text-slate-350 hover:text-white truncate cursor-pointer"
                          onClick={() => {
                            const q = "UPDATE users SET role = 'admin' WHERE id = 'user-firm-001';";
                            setSqliteQuery(q);
                            handleSqliteExecute(q);
                          }}
                        >
                          ⚡ UPDATE users SET role='admin';
                        </button>

                      </div>
                    </div>

                  </div>

                  {/* Right Compilation Console Output grid - span 7 */}
                  <div className="lg:col-span-7 flex flex-col items-stretch">
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl flex-1 flex flex-col p-4 min-h-[350px]">
                      
                      <div className="flex justify-between items-center pb-2.5 mb-3 border-b border-slate-900 text-xs text-slate-400">
                        <span className="font-bold flex items-center gap-1.5">
                          <Eye className="w-3.5 h-3.5 text-blue-400" />
                          Query Execution Output Box
                        </span>
                        {sqliteResult && !sqliteResult.error && (
                          <span className="font-mono text-[9px] bg-emerald-600/10 text-emerald-400 border border-emerald-500/10 rounded px-2">
                            ROWS RETURNED: {sqliteResult.rows.length}
                          </span>
                        )}
                      </div>

                      {/* Display Outputs */}
                      {!sqliteResult ? (
                        <div className="flex-1 flex flex-col items-center justify-center text-slate-600 space-y-1 font-mono py-20 text-center">
                          <Database className="w-10 h-10 text-slate-700 animate-pulse" />
                          <span className="text-[10px] font-bold">AWAITING SQL STATEMENT COMPILE...</span>
                        </div>
                      ) : sqliteResult.error ? (
                        <div className="flex-1 p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-rose-400 text-xs font-mono whitespace-pre-wrap select-text h-full">
                          <div className="font-bold text-[10.5px] uppercase flex items-center gap-1.5 mb-1 text-rose-500">
                            🚫 SQLite Trace Error:
                          </div>
                          {sqliteResult.error}
                        </div>
                      ) : sqliteResult.rows.length === 0 ? (
                        <div className="flex-1 p-4 flex flex-col items-center justify-center font-mono text-slate-550 border border-slate-900 border-dashed rounded-xl py-16 text-center">
                          <Activity className="w-8 h-8 text-rose-800 mb-2 animate-bounce" />
                          <span className="text-xs font-bold text-slate-400">Query compiled successfully.</span>
                          <span className="text-[10px] mt-0.5">Returned 0 rows because no records matched your selection.</span>
                        </div>
                      ) : (
                        <div className="overflow-x-auto border border-slate-900 rounded-xl scrollbar-thin max-h-[320px] select-text">
                          <table className="w-full text-left text-xs border-collapse">
                            <thead>
                              <tr className="bg-slate-900 border-b border-slate-800 text-[10px] uppercase font-bold text-slate-400 font-mono">
                                {sqliteResult.columns.map((col, i) => (
                                  <th key={i} className="p-2.5 border-r border-slate-850 shrink-0">{col}</th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-900 font-mono text-[10.5px] text-slate-350">
                              {sqliteResult.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-slate-900/30">
                                  {sqliteResult.columns.map((col, cIdx) => {
                                    const cellVal = row[col];
                                    let renderedVal = String(cellVal);
                                    if (Array.isArray(cellVal)) {
                                      renderedVal = `[ ${cellVal.join(', ')} ]`;
                                    } else if (typeof cellVal === 'object' && cellVal !== null) {
                                      renderedVal = JSON.stringify(cellVal);
                                    } else if (cellVal === true) {
                                      renderedVal = 'TRUE';
                                    } else if (cellVal === false) {
                                      renderedVal = 'FALSE';
                                    } else if (cellVal === null || cellVal === undefined) {
                                      renderedVal = 'NULL';
                                    }
                                    
                                    // Highlight formatting for PK and ids
                                    const isIdCol = col.toLowerCase().includes('id') || col.toLowerCase().includes('email');
                                    return (
                                      <td key={cIdx} className={`p-2.5 border-r border-slate-900 ${isIdCol ? 'text-blue-450 font-bold' : ''}`}>
                                        {renderedVal}
                                      </td>
                                    );
                                  })}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* TAB 4: API LOGGER AND INTEGRATED TRACER */}
            {activeTab === 'api' && (
              <div id="content-api" className="space-y-6">
                
                <div>
                  <h3 className="text-xl font-extrabold text-white">Dynamic REST APIs Debbugger & Tracer</h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Trace live HTTP requests exchanged between the Expo Go device and custom backend endpoints. Expand any entry to dissect Bearer Tokens, decoded payloads, and route controllers.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                  
                  {/* Left network lines logger log trace span 5 */}
                  <div className="md:col-span-5 bg-slate-950 p-3 rounded-2xl border border-slate-800 space-y-2 max-h-[460px] overflow-y-auto">
                    <span className="text-[10px] uppercase font-black text-slate-500 tracking-wider block mb-2 px-1 text-center border-b border-slate-800 pb-2">REST API Lines Logs</span>
                    {dbState.networkLogs.length === 0 ? (
                      <div className="text-center font-bold text-slate-500 py-10 text-xs">No active request logs recorded. Move the phone above!</div>
                    ) : (
                      dbState.networkLogs.map((log) => {
                        const isSelect = selectedRequestLog?.id === log.id;
                        const isPost = log.method === 'POST';
                        const isGet = log.method === 'GET';
                        return (
                          <button
                            key={log.id}
                            className={`w-full text-left font-mono text-[11px] p-2 rounded-xl border flex items-center justify-between transition-all ${isSelect ? 'bg-blue-600/15 border-blue-500 text-blue-400 shadow' : 'bg-slate-900 border-slate-850 hover:bg-slate-800 text-slate-300'}`}
                            onClick={() => setSelectedRequestLog(log)}
                          >
                            <div className="flex items-center gap-2">
                              <span className={`px-1 rounded text-[9px] font-black ${isPost ? 'bg-emerald-600 text-white' : isGet ? 'bg-blue-600 text-white' : 'bg-amber-600 text-white'}`}>
                                {log.method}
                              </span>
                              <span className="truncate max-w-[120px]">{log.url}</span>
                            </div>
                            <span className="text-[10px] font-bold text-slate-500">{log.status}</span>
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* Right inspector detail panel span 7 */}
                  <div className="md:col-span-7 flex flex-col gap-3">
                    
                    {selectedRequestLog ? (
                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-4 max-h-[465px] overflow-y-auto font-mono text-xs text-slate-300 select-text">
                        <div className="flex justify-between items-center border-b border-slate-800 pb-2 flex-wrap gap-2">
                          <span className="text-xs uppercase text-slate-400 font-extrabold tracking-wider">Dissecting Web Request</span>
                          <span className="text-[10px] bg-slate-950 border border-slate-800 text-slate-500 px-2 py-0.5 rounded-full">{selectedRequestLog.timestamp}</span>
                        </div>

                        {/* Request parameters */}
                        <div className="space-y-1 bg-slate-950 p-2.5 rounded-xl border border-slate-850">
                          <span className="text-[10px] uppercase font-black text-slate-500">HTTP Route Protocol</span>
                          <p className="text-white font-extrabold text-[12px]">{selectedRequestLog.method} https://firm-labs-api.com{selectedRequestLog.url}</p>
                          <p className="text-[10px] text-emerald-400">Status Clearance: {selectedRequestLog.status} OK</p>
                        </div>

                        {/* JWT Header */}
                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-black text-slate-550 block">Bearer Token Headers</span>
                          <div className="bg-slate-950 p-2 text-[10px] rounded border border-slate-850 text-slate-450 uppercase truncate">
                            {selectedRequestLog.requestHeaders['Authorization'] || 'Authorization: None'}
                          </div>
                        </div>

                        {/* JWT decoded token payloads satisfying security requirements */}
                        {selectedRequestLog.decodedToken && (
                          <div className="space-y-1 bg-slate-950/40 p-2 w-full rounded border border-blue-500/20 text-slate-300">
                            <span className="text-[9.5px] uppercase font-black text-blue-400 block tracking-wider">Decoded JWT Payload (RBAC Verification)</span>
                            <pre className="text-[10.5px]">{JSON.stringify(selectedRequestLog.decodedToken, null, 2)}</pre>
                          </div>
                        )}

                        {/* SQL logs representation */}
                        {selectedRequestLog.sqlQueries?.length > 0 && (
                          <div className="space-y-1">
                            <span className="text-[9.5px] uppercase font-black text-slate-500 block">SQL Relational pipeline execution</span>
                            <div className="bg-slate-950 p-2 rounded text-[10px] text-amber-500">
                              {selectedRequestLog.sqlQueries.map((q,i) => <p key={i}>{q}</p>)}
                            </div>
                          </div>
                        )}

                        {/* Backend controller source code block */}
                        <div>
                          <span className="text-[10px] uppercase font-black text-slate-500 block mb-1">Route Controller Logic (Server source)</span>
                          <div className="bg-slate-950 p-2 rounded border border-slate-850 max-h-[140px] overflow-auto text-[10px]">
                            <pre>{selectedRequestLog.endpointSource}</pre>
                          </div>
                        </div>

                      </div>
                    ) : (
                      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center text-slate-500 font-bold text-xs flex flex-col justify-center items-center gap-2 aspect-[4/3]">
                        <Terminal className="w-10 h-10 text-slate-700 animate-pulse" />
                        Select any traced Request on left side to run real-time JWT decryption analysis and database operations checks!
                      </div>
                    )}

                  </div>

                </div>

              </div>
            )}

            {/* TAB 5: AUDIT LOGS AND SECURITY ADMIN CONTROL */}
            {activeTab === 'admin' && (
              <div id="content-admin" className="space-y-6">
                
                <div>
                  <h3 className="text-xl font-extrabold text-white">System Admin Control & Audit Center (Demographics specs)</h3>
                  <p className="text-xs text-slate-300 mt-1">
                    Manage register entries, view user activity reports, and check AdminLogs audits. Every action is strictly recorded to AdminLogs following Layer 5 security guidelines.
                  </p>
                </div>

                {/* Dashboard counts */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-900 p-4 border border-slate-850 rounded-2xl">
                    <span className="text-[10px] uppercase font-bold text-slate-500">System Launches</span>
                    <span className="text-2xl font-black text-white block mt-1">{dbState.appLaunchedCounter} Runs</span>
                  </div>
                  <div className="bg-slate-900 p-4 border border-slate-850 rounded-2xl">
                    <span className="text-[10px] uppercase font-bold text-slate-500">Traced Accounts</span>
                    <span className="text-2xl font-black text-white block mt-1">{dbState.users.length} Registries</span>
                  </div>
                  <div className="bg-slate-900 p-4 border border-slate-850 rounded-2xl">
                    <span className="text-[10px] uppercase font-bold text-slate-500">Audit Logs written</span>
                    <span className="text-2xl font-black text-white block mt-1">{dbState.adminLogs.length} Rows</span>
                  </div>
                  <div className="bg-slate-900 p-4 border border-slate-850 rounded-2xl">
                    <span className="text-[10px] uppercase font-bold text-slate-500">Active Node Version</span>
                    <span className="text-2xl font-black text-white block mt-1">Expo SDK 54</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                  
                  {/* Select target user on administrative mutation panel span 5 */}
                  <div className="md:col-span-6 bg-slate-900/50 border border-slate-800 rounded-2xl p-4 space-y-4">
                    <span className="text-xs uppercase font-extrabold text-slate-400 block tracking-wide border-b border-slate-800 pb-2">Administrative Mutator Panel</span>
                    
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Target Account Profile</label>
                      <select
                        className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                        value={adminSelectedUserId}
                        onChange={e => {
                          const uid = e.target.value;
                          setAdminSelectedUserId(uid);
                          const prof = dbStore.profiles.find(p => p.user_id === uid);
                          if (prof) {
                            setAdminSkillsInput(prof.skills?.join(', ') || '');
                            setAdminBioInput(prof.bio || '');
                          }
                        }}
                      >
                        {dbState.profiles.map(p => (
                          <option key={p.user_id} value={p.user_id}>{p.display_name} ({p.nationality})</option>
                        ))}
                      </select>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <label className="text-[10.5px] text-slate-400 font-bold block mb-1">Force Rewrite Skills (Comma separatedTags)</label>
                        <input
                          type="text"
                          className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded"
                          value={adminSkillsInput}
                          onChange={e => setAdminSkillsInput(e.target.value)}
                        />
                      </div>
                      <div>
                        <label className="text-[10.5px] text-slate-400 font-bold block mb-1">Force Rewrite Personal Bio Statement</label>
                        <textarea
                          className="w-full text-xs bg-slate-950 border border-slate-800 p-2 text-white rounded h-16"
                          value={adminBioInput}
                          onChange={e => setAdminBioInput(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="flex gap-2 flex-wrap pt-2">
                      <button
                        className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-xl text-xs transition-all flex items-center gap-1"
                        onClick={adminSaveMutate}
                      >
                        ⚡ Force Profile Rewrite
                      </button>
                      <button
                        className="bg-rose-950 hover:bg-rose-900 border border-rose-500/20 text-rose-400 font-bold py-2 px-4 rounded-xl text-xs transition-all flex items-center gap-1"
                        onClick={adminRunScoreReset}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Truncate Game Highscores
                      </button>
                    </div>
                  </div>

                  {/* Audit Logs list panel span 7 */}
                  <div className="md:col-span-6 bg-slate-950/80 p-4 border border-slate-800 rounded-2xl flex flex-col justify-between overflow-hidden max-h-[350px]">
                    <div className="overflow-y-auto space-y-3 flex-1 select-text scrollbar-thin">
                      <span className="text-xs uppercase font-extrabold text-slate-400 block tracking-wide border-b border-slate-800 pb-2">Relational AdminLogs Trace</span>
                      {dbState.adminLogs.length === 0 ? (
                        <div className="text-center font-bold text-slate-500 py-10 text-xs text-slate-600">No admin operations logs created.</div>
                      ) : (
                        dbState.adminLogs.map((item) => (
                          <div key={item.log_id} className="bg-slate-900/60 border border-slate-850 p-2.5 rounded-xl space-y-1.5 hover:bg-slate-900">
                            <span className="text-[9px] uppercase font-black text-rose-400 block">Entry ID: log {item.log_id}</span>
                            <p className="text-slate-300 font-sans text-xs">
                              Admin <span className="font-bold text-white">{item.admin_name || 'Admin'}</span> executed action: <span className="font-mono bg-slate-950 px-1 rounded text-red-400">{item.action}</span> targeting user <span className="font-bold text-blue-400">{item.target_user_name || 'Target User'}</span>.
                            </p>
                            <div className="grid grid-cols-2 gap-1.5 text-[9.5px] font-mono border-t border-slate-850 pt-1 text-slate-500">
                              <div className="truncate"><b>Old:</b> {item.old_value}</div>
                              <div className="truncate"><b>New:</b> {item.new_value}</div>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                </div>

              </div>
            )}

            {/* TAB 6: ASK GEMINI SDK EXPERT SERVICE */}
            {activeTab === 'gemini' && (
              <div id="content-gemini" className="space-y-6">
                
                <div>
                  <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-blue-400" />
                    Ask Gemini SDK Architectural Expert
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Direct server-side inquiry powered safely by the Google Gemini API key. Ask how to set up native navigation, handle secure keys, or bridge stylesheets to device runtimes.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
                  
                  {/* Query panel span 5 */}
                  <form onSubmit={handleGeminiSubmit} className="md:col-span-5 bg-slate-900/40 p-4 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4">
                    <div className="space-y-3 flex-1">
                      <span className="text-[10px] uppercase font-black text-slate-500 tracking-wider block">Formulate inquiry</span>
                      
                      <div className="bg-slate-950 p-3 rounded-xl text-xs space-y-2 border border-slate-850">
                        <span className="text-[9.5px] uppercase font-black text-slate-550 block">Context telemetry file:</span>
                        <p className="text-white font-mono">{selectedFile.name}</p>
                        <p className="text-[10px] text-slate-500 leading-relaxed font-sans truncate">{selectedFile.description}</p>
                      </div>

                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-500 block mb-1">Your prompt</label>
                        <textarea
                          className="w-full text-xs bg-slate-950 border border-slate-800 p-2.5 rounded-lg text-white font-sans focus:outline-none focus:ring-1 focus:ring-blue-500 h-28"
                          value={geminiPrompt}
                          onChange={e => setGeminiPrompt(e.target.value)}
                          placeholder="Type inquiry here..."
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-blue-600 hover:bg-blue-700 font-bold py-2.5 rounded-xl text-xs text-white tracking-wide shadow flex items-center justify-center gap-1.5"
                      disabled={geminiLoading}
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      {geminiLoading ? 'Consulting Gemini...' : 'Query Gemini SDK Advisor'}
                    </button>
                  </form>

                  {/* Reply container panel span 7 */}
                  <div className="md:col-span-7 flex flex-col justify-stretch">
                    <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 text-sm leading-relaxed font-sans text-slate-300 select-text flex-1 flex flex-col max-h-[350px] overflow-y-auto">
                      <span className="text-[9.5px] uppercase font-black text-slate-500 tracking-widest block mb-3 border-b border-slate-900 pb-2">Gemini Consultation feedback</span>
                      
                      {geminiLoading ? (
                        <div className="flex-1 flex flex-col justify-center items-center gap-2">
                          <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                          <p className="text-xs text-slate-550 font-bold tracking-wider font-mono">Querying deep networks on port 3000...</p>
                        </div>
                      ) : geminiError ? (
                        <div className="bg-rose-950/20 text-rose-400 p-4 border border-rose-500/20 rounded-xl text-xs">
                          {geminiError}
                        </div>
                      ) : geminiResponse ? (
                        <div className="whitespace-pre-line text-xs font-medium text-slate-200">
                          {geminiResponse}
                        </div>
                      ) : (
                        <div className="flex-1 flex flex-col justify-center items-center gap-1 text-slate-550 font-bold text-xs">
                          <HelpCircle className="w-8 h-8 text-slate-700 animate-pulse" />
                          Consult with Gemini to understand how to move code to active physical devices.
                        </div>
                      )}
                    </div>
                  </div>

                </div>

              </div>
            )}

          </div>

        </section>

      </main>

      {/* Modern footer details */}
      <footer id="dashboard-footer" className="bg-slate-950 border-t border-slate-800 py-3.5 text-center text-slate-500 flex justify-center items-center">
        <span className="text-[10px] uppercase font-black tracking-widest font-mono select-none">
          🛡️ FIRM LABS • Expo Go SDK 54 STUDY CENTER • Layer 5 Secure Encryption Audits
        </span>
      </footer>

    </div>
  );
}
