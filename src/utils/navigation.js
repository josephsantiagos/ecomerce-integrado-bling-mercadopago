// Sistema de navegação simples sem react-router-dom
let currentPath = window.location.hash.slice(1) || '/';
let listeners = [];

export const navigate = (path) => {
  currentPath = path;
  window.location.hash = path;
  listeners.forEach(listener => listener(path));
};

export const getCurrentPath = () => {
  return window.location.hash.slice(1) || '/';
};

export const subscribe = (listener) => {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter(l => l !== listener);
  };
};

// Escutar mudanças no hash
if (typeof window !== 'undefined') {
  window.addEventListener('hashchange', () => {
    currentPath = window.location.hash.slice(1) || '/';
    listeners.forEach(listener => listener(currentPath));
  });
}

