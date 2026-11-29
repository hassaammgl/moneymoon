/**
 * Session storage for supabase-js — native.
 *
 * `expo-sqlite/localStorage/install` gives React Native a synchronous
 * localStorage backed by SQLite. Metro picks this file on iOS and Android;
 * the web build uses `session-storage.web.ts`, so the Node server export never
 * evaluates the native shim.
 */
import 'expo-sqlite/localStorage/install';

export const sessionStorage = localStorage;
