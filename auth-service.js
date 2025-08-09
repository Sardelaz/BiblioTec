// auth-service.js

import { auth } from './firebase-config.js';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js';

/**
 * Observa o estado de autenticação do usuário.
 * @param {Function} callback - A função a ser chamada com o usuário logado ou nulo.
 */
export function subscribeToAuthChanges(callback) {
  onAuthStateChanged(auth, callback);
}

/**
 * Tenta fazer login com e-mail e senha.
 * @param {string} email - O e-mail do administrador.
 * @param {string} password - A senha do administrador.
 * @returns {Promise<any>} - Uma promessa que resolve com o usuário logado ou rejeita com um erro.
 */
export async function loginAdmin(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

/**
 * Tenta fazer logout do usuário.
 * @returns {Promise<void>}
 */
export async function logoutAdmin() {
  return signOut(auth);
}