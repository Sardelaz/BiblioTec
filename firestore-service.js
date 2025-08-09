// firestore-service.js

import { db, booksCollection, loansCollection } from './firebase-config.js';
import { getDocs, onSnapshot, addDoc, updateDoc, deleteDoc, where, query, writeBatch, doc, getDoc } from 'https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js';

/**
 * Busca todos os livros.
 * @returns {Promise<Array>} - Uma promessa que resolve com a lista de livros.
 */
export async function fetchAllBooks() {
  const snapshot = await getDocs(booksCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

/**
 * Adiciona um novo livro ao Firestore.
 * @param {Object} bookData - Os dados do novo livro.
 */
export async function addNewBook(bookData) {
  return addDoc(booksCollection, bookData);
}

/**
 * Deleta um livro pelo ID.
 * @param {string} bookId - O ID do livro a ser deletado.
 */
export async function deleteBook(bookId) {
  return deleteDoc(doc(db, 'books', bookId));
}

/**
 * Atualiza os dados de um livro.
 * @param {string} bookId - O ID do livro.
 * @param {Object} updatedData - Os dados a serem atualizados.
 */
export async function updateBook(bookId, updatedData) {
  return updateDoc(doc(db, 'books', bookId), updatedData);
}

/**
 * Busca todos os empréstimos.
 * @returns {Promise<Array>}
 */
export async function fetchAllLoans() {
  const snapshot = await getDocs(loansCollection);
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
}

/**
 * Cria um novo empréstimo.
 * @param {Object} loanData - Os dados do empréstimo.
 */
export async function createLoan(loanData) {
  return addDoc(loansCollection, loanData);
}

/**
 * Adiciona os livros iniciais ao banco de dados se a coleção estiver vazia.
 * @param {Array<Object>} initialBooks - A lista de livros iniciais.
 */
export async function setupInitialBooks(initialBooks) {
  const snapshot = await getDocs(booksCollection);
  if (snapshot.empty) {
    const batch = writeBatch(db);
    initialBooks.forEach(book => {
      const docRef = doc(booksCollection, book.id);
      batch.set(docRef, book);
    });
    await batch.commit();
    console.log('Livros iniciais adicionados.');
  }
}