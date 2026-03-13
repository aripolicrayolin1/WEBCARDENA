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

/** Iniciar sesión de forma anónima (no bloqueante). */
export function initiateAnonymousSignIn(authInstance: Auth): void {
  signInAnonymously(authInstance).catch((error) => {
    if (error.code !== 'auth/cancelled-popup-request') {
      // Los errores se manejan de forma silenciosa para no interrumpir el flujo
    }
  });
}

/** Iniciar registro con email/password (no bloqueante). */
export function initiateEmailSignUp(authInstance: Auth, email: string, password: string): void {
  createUserWithEmailAndPassword(authInstance, email, password).catch(() => {});
}

/** Iniciar sesión con email/password (no bloqueante). */
export function initiateEmailSignIn(authInstance: Auth, email: string, password: string): void {
  signInWithEmailAndPassword(authInstance, email, password).catch(() => {});
}

/** Iniciar sesión con Facebook (no bloqueante). */
export function initiateFacebookSignIn(authInstance: Auth): void {
  const provider = new FacebookAuthProvider();
  signInWithPopup(authInstance, provider).catch((error) => {
    if (error.code !== 'auth/cancelled-popup-request') {
      // Ignoramos la cancelación manual del usuario
    }
  });
}

/** Iniciar sesión con Google (no bloqueante). */
export function initiateGoogleSignIn(authInstance: Auth): void {
  const provider = new GoogleAuthProvider();
  signInWithPopup(authInstance, provider).catch((error) => {
    if (error.code !== 'auth/cancelled-popup-request') {
      // Ignoramos la cancelación manual del usuario
    }
  });
}
