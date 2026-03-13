'use client';
import {
  Auth,
  signInAnonymously,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  FacebookAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';

/**
 * Función auxiliar para capturar errores de cancelación de popup y evitar errores de tiempo de ejecución.
 */
const handleAuthError = (error: any) => {
  if (
    error.code === 'auth/cancelled-popup-request' || 
    error.code === 'auth/popup-closed-by-user' ||
    error.code === 'auth/cancelled-popup-request'
  ) {
    return; // Ignorar silenciosamente las cancelaciones del usuario
  }
  // Aquí se podrían manejar otros errores si fuera necesario
};

/** Iniciar sesión de forma anónima (no bloqueante). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance).catch(handleAuthError);
}

/** Iniciar registro con email/password (no bloqueante). */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string): void {
  createUserWithEmailAndPassword(authInstance, email, password).catch(handleAuthError);
}

/** Iniciar sesión con email/password (no bloqueante). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  signInWithEmailAndPassword(authInstance, email, password).catch(handleAuthError);
}

/** Iniciar sesión con Facebook (no bloqueante). */
export function initiateFacebookSignIn(authInstance: Auth): void {
  const provider = new FacebookAuthProvider();
  signInWithPopup(authInstance, provider).catch(handleAuthError);
}

/** Iniciar sesión con Google (no bloqueante). */
export function initiateGoogleSignIn(authInstance: Auth): void {
  const provider = new GoogleAuthProvider();
  signInWithPopup(authInstance, provider).catch(handleAuthError);
}
