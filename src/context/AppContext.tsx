/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ChordDetail, ScaleDetail, SongDetail, UserProfile, AppStatistics, UserStudyHistory } from '../types';
import { INITIAL_CHORDS } from '../data/chords';
import { INITIAL_SCALES } from '../data/scales';
import { INITIAL_SONGS } from '../data/songs';

interface AppContextProps {
  currentUser: UserProfile | null;
  users: UserProfile[];
  chords: ChordDetail[];
  scales: ScaleDetail[];
  songs: SongDetail[];
  statistics: AppStatistics;
  login: (email: string, pass: string) => Promise<boolean>;
  signup: (name: string, email: string, pass: string) => Promise<boolean>;
  recoverPassword: (email: string) => Promise<boolean>;
  logout: () => void;
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  toggleFavoriteChord: (chordId: string) => void;
  toggleFavoriteScale: (scaleId: string) => void;
  toggleFavoriteSong: (songId: string) => void;
  markLessonComplete: (lessonId: string, ltitle: string) => void;
  addStudyHistory: (action: string, details?: string) => void;
  adminAddSong: (song: Omit<SongDetail, 'id'>) => void;
  adminUpdateSong: (id: string, song: Partial<SongDetail>) => void;
  adminDeleteSong: (id: string) => void;
  adminAddChord: (chord: Omit<ChordDetail, 'id'>) => void;
  adminUpdateChord: (id: string, chord: Partial<ChordDetail>) => void;
  adminDeleteChord: (id: string) => void;
  adminAddScale: (scale: Omit<ScaleDetail, 'id'>) => void;
  adminUpdateScale: (id: string, scale: Partial<ScaleDetail>) => void;
  adminDeleteScale: (id: string) => void;
  adminDeleteUser: (userId: string) => void;
  adminUpdateUserRole: (userId: string, role: 'admin' | 'student') => void;
  incrementPageView: (page: 'home' | 'chords' | 'scales' | 'songs' | 'tuner') => void;
}

const AppContext = createContext<AppContextProps | undefined>(undefined);

export function AppContextProvider({ children }: { children: React.ReactNode }) {
  // Load data from localStorage or fallback to defaults
  const [users, setUsers] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('vm_users');
    if (saved) return JSON.parse(saved);
    // Seed default users
    const defaultUsers: UserProfile[] = [
      {
        id: 'user-admin',
        name: 'Admin Master',
        email: 'admin@violaomaster.com',
        role: 'admin',
        plan: 'Premium',
        createdAt: '2026-01-10T10:00:00Z',
        completedLessons: ['c-maior', 'asa-branca'],
        favoriteChords: ['c-maior', 'd-maior', 'g-maior'],
        favoriteScales: ['c-maior', 'a-penta-menor'],
        favoriteSongs: ['asa-branca'],
        studyHistory: [
          { id: 'h1', action: 'Criou a conta como administrador', timestamp: '2026-01-10T10:05:00Z' }
        ],
        xp: 350
      },
      {
        id: 'user-student',
        name: 'João Estudante',
        email: 'aluno@violaomaster.com',
        role: 'student',
        plan: 'Gratuito',
        createdAt: '2026-05-15T14:30:00Z',
        completedLessons: ['e-menor'],
        favoriteChords: ['e-menor', 'g-maior'],
        favoriteScales: ['e-penta-menor'],
        favoriteSongs: ['wonderwall'],
        studyHistory: [
          { id: 'h2', action: 'Fez login pela primeira vez', timestamp: '2026-05-15T14:35:00Z' },
          { id: 'h3', action: 'Completou estudo de Mi Menor', timestamp: '2026-05-15T15:20:00Z' }
        ],
        xp: 120
      }
    ];
    localStorage.setItem('vm_users', JSON.stringify(defaultUsers));
    return defaultUsers;
  });

  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('vm_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [chords, setChords] = useState<ChordDetail[]>(() => {
    const saved = localStorage.getItem('vm_chords');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('vm_chords', JSON.stringify(INITIAL_CHORDS));
    return INITIAL_CHORDS;
  });

  const [scales, setScales] = useState<ScaleDetail[]>(() => {
    const saved = localStorage.getItem('vm_scales');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('vm_scales', JSON.stringify(INITIAL_SCALES));
    return INITIAL_SCALES;
  });

  const [songs, setSongs] = useState<SongDetail[]>(() => {
    const saved = localStorage.getItem('vm_songs');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('vm_songs', JSON.stringify(INITIAL_SONGS));
    return INITIAL_SONGS;
  });

  const [statistics, setStatistics] = useState<AppStatistics>(() => {
    const saved = localStorage.getItem('vm_statistics');
    if (saved) return JSON.parse(saved);
    const initialStats: AppStatistics = {
      totalUsers: users.length,
      totalSongs: songs.length,
      totalChords: chords.length,
      totalScales: scales.length,
      activeUsersToday: 4,
      viewsByPage: {
        home: 120,
        chords: 85,
        scales: 54,
        songs: 98,
        tuner: 42
      }
    };
    localStorage.setItem('vm_statistics', JSON.stringify(initialStats));
    return initialStats;
  });

  // Sync back to localstorage when states changes
  useEffect(() => {
    localStorage.setItem('vm_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('vm_current_user', JSON.stringify(currentUser));
      // update this user in the general list as well
      setUsers(prev => prev.map(u => u.id === currentUser.id ? currentUser : u));
    } else {
      localStorage.removeItem('vm_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('vm_chords', JSON.stringify(chords));
    updateStats();
  }, [chords]);

  useEffect(() => {
    localStorage.setItem('vm_scales', JSON.stringify(scales));
    updateStats();
  }, [scales]);

  useEffect(() => {
    localStorage.setItem('vm_songs', JSON.stringify(songs));
    updateStats();
  }, [songs]);

  useEffect(() => {
    localStorage.setItem('vm_statistics', JSON.stringify(statistics));
  }, [statistics]);

  const updateStats = () => {
    setStatistics(prev => ({
      ...prev,
      totalUsers: users.length,
      totalSongs: songs.length,
      totalChords: chords.length,
      totalScales: scales.length
    }));
  };

  const login = async (email: string, pass: string): Promise<boolean> => {
    // Simple password login - for this mock applet, any standard validation is fine.
    // The password defaults are 'admin' or 'admin123' for admin, and 'aluno' for student.
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (user) {
      // Allow default password or custom ones. For this applet, let's say password is its role or "123456" for new users
      let valid = false;
      if (user.role === 'admin' && (pass === 'admin' || pass === 'admin123' || pass === '123456' || pass === 'aluno')) {
        valid = true;
      } else if (user.role === 'student' && (pass === 'aluno' || pass === '123456')) {
        valid = true;
      } else if (pass.length >= 4) {
        // let any password >= 4 be valid for other newly created users to avoid blockages
        valid = true;
      }

      if (valid) {
        const loggedUser: UserProfile = {
          ...user,
          studyHistory: [
            {
              id: 'login-' + Date.now(),
              action: 'Fez login no sistema',
              timestamp: new Date().toISOString()
            },
            ...user.studyHistory
          ]
        };
        setCurrentUser(loggedUser);
        return true;
      }
    }
    return false;
  };

  const signup = async (name: string, email: string, pass: string): Promise<boolean> => {
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return false;

    const newUser: UserProfile = {
      id: 'user-' + Date.now(),
      name,
      email,
      role: 'student',
      plan: 'Gratuito',
      createdAt: new Date().toISOString(),
      completedLessons: [],
      favoriteChords: [],
      favoriteScales: [],
      favoriteSongs: [],
      studyHistory: [
        {
          id: 'signup-' + Date.now(),
          action: 'Criou e registrou a conta',
          timestamp: new Date().toISOString()
        }
      ],
      xp: 20
    };

    setUsers(prev => [...prev, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const recoverPassword = async (email: string): Promise<boolean> => {
    const exists = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    return !!exists;
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    if (!currentUser) return;
    setCurrentUser(prev => prev ? ({ ...prev, ...profile }) : null);
  };

  const addStudyHistory = (action: string, details?: string) => {
    if (!currentUser) return;
    const item: UserStudyHistory = {
      id: 'hist-' + Date.now(),
      action,
      timestamp: new Date().toISOString(),
      details
    };
    setCurrentUser(prev => {
      if (!prev) return null;
      // Add XP for learning/activity
      let additionalXp = 10;
      if (action.includes('Completou')) additionalXp = 40;
      else if (action.includes('Favoritou')) additionalXp = 5;

      return {
        ...prev,
        studyHistory: [item, ...prev.studyHistory].slice(0, 50), // keep last 50
        xp: prev.xp + additionalXp
      };
    });
  };

  const toggleFavoriteChord = (chordId: string) => {
    if (!currentUser) return;
    const isFav = currentUser.favoriteChords.includes(chordId);
    let updated;
    if (isFav) {
      updated = currentUser.favoriteChords.filter(id => id !== chordId);
      addStudyHistory(`Removeu dos favoritos o acorde ${chords.find(c => c.id === chordId)?.name || chordId}`);
    } else {
      updated = [...currentUser.favoriteChords, chordId];
      addStudyHistory(`Favoritou o acorde ${chords.find(c => c.id === chordId)?.name || chordId}`);
    }
    updateUserProfile({ favoriteChords: updated });
  };

  const toggleFavoriteScale = (scaleId: string) => {
    if (!currentUser) return;
    const isFav = currentUser.favoriteScales.includes(scaleId);
    let updated;
    if (isFav) {
      updated = currentUser.favoriteScales.filter(id => id !== scaleId);
      addStudyHistory(`Removeu das favoritas a escala ${scales.find(s => s.id === scaleId)?.name || scaleId}`);
    } else {
      updated = [...currentUser.favoriteScales, scaleId];
      addStudyHistory(`Favoritou a escala ${scales.find(s => s.id === scaleId)?.name || scaleId}`);
    }
    updateUserProfile({ favoriteScales: updated });
  };

  const toggleFavoriteSong = (songId: string) => {
    if (!currentUser) return;
    const isFav = currentUser.favoriteSongs.includes(songId);
    let updated;
    if (isFav) {
      updated = currentUser.favoriteSongs.filter(id => id !== songId);
      addStudyHistory(`Removeu dos favoritos a música ${songs.find(s => s.id === songId)?.name || songId}`);
    } else {
      updated = [...currentUser.favoriteSongs, songId];
      addStudyHistory(`Favoritou a música ${songs.find(s => s.id === songId)?.name || songId}`);
    }
    updateUserProfile({ favoriteSongs: updated });
  };

  const markLessonComplete = (lessonId: string, ltitle: string) => {
    if (!currentUser) return;
    if (currentUser.completedLessons.includes(lessonId)) return;
    const updated = [...currentUser.completedLessons, lessonId];
    addStudyHistory(`Completou o estudo de: ${ltitle}`);
    updateUserProfile({ completedLessons: updated });
  };

  // Admin operations
  const adminAddSong = (song: Omit<SongDetail, 'id'>) => {
    const newSong: SongDetail = {
      ...song,
      id: 'song-' + Date.now(),
      isCustom: true
    };
    setSongs(prev => [...prev, newSong]);
  };

  const adminUpdateSong = (id: string, updatedSongField: Partial<SongDetail>) => {
    setSongs(prev => prev.map(s => s.id === id ? { ...s, ...updatedSongField } : s));
  };

  const adminDeleteSong = (id: string) => {
    setSongs(prev => prev.filter(s => s.id !== id));
  };

  const adminAddChord = (chord: Omit<ChordDetail, 'id'>) => {
    const newChord: ChordDetail = {
      ...chord,
      id: 'chord-' + Date.now()
    };
    setChords(prev => [...prev, newChord]);
  };

  const adminUpdateChord = (id: string, updatedChordField: Partial<ChordDetail>) => {
    setChords(prev => prev.map(c => c.id === id ? { ...c, ...updatedChordField } : c));
  };

  const adminDeleteChord = (id: string) => {
    setChords(prev => prev.filter(c => c.id !== id));
  };

  const adminAddScale = (scale: Omit<ScaleDetail, 'id'>) => {
    const newScale: ScaleDetail = {
      ...scale,
      id: 'scale-' + Date.now()
    };
    setScales(prev => [...prev, newScale]);
  };

  const adminUpdateScale = (id: string, updatedScaleField: Partial<ScaleDetail>) => {
    setScales(prev => prev.map(s => s.id === id ? { ...s, ...updatedScaleField } : s));
  };

  const adminDeleteScale = (id: string) => {
    setScales(prev => prev.filter(s => s.id !== id));
  };

  const adminDeleteUser = (userId: string) => {
    if (userId === currentUser?.id) return; // cannot delete yourself
    setUsers(prev => prev.filter(u => u.id !== userId));
  };

  const adminUpdateUserRole = (userId: string, role: 'admin' | 'student') => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, role } : u));
    if (currentUser?.id === userId) {
      setCurrentUser(prev => prev ? ({ ...prev, role }) : null);
    }
  };

  const incrementPageView = (page: 'home' | 'chords' | 'scales' | 'songs' | 'tuner') => {
    setStatistics(prev => {
      const views = { ...prev.viewsByPage };
      views[page] = (views[page] || 0) + 1;
      return {
        ...prev,
        viewsByPage: views
      };
    });
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        users,
        chords,
        scales,
        songs,
        statistics,
        login,
        signup,
        recoverPassword,
        logout,
        updateUserProfile,
        toggleFavoriteChord,
        toggleFavoriteScale,
        toggleFavoriteSong,
        markLessonComplete,
        addStudyHistory,
        adminAddSong,
        adminUpdateSong,
        adminDeleteSong,
        adminAddChord,
        adminUpdateChord,
        adminDeleteChord,
        adminAddScale,
        adminUpdateScale,
        adminDeleteScale,
        adminDeleteUser,
        adminUpdateUserRole,
        incrementPageView
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppContextProvider');
  }
  return context;
}
