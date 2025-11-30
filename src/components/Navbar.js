import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { navigate } from '../utils/navigation';
import {
  ShoppingCartIcon,
  UserIcon,
  Bars3Icon,
  XMarkIcon,
} from './Icons';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { getTotalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleLinkClick = (path) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button
            onClick={() => handleLinkClick('/')}
            className="flex items-center gap-2 cursor-pointer"
          >
            <img 
              src="/agro.png" 
              alt="Agro + Construção" 
              className="h-10 w-auto"
              onError={(e) => {
                // Se a imagem não carregar, esconde e mostra apenas o texto
                e.target.style.display = 'none';
              }}
            />
            <span className="text-2xl font-bold text-green-600">Agro + Construção</span>
          </button>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <button
              onClick={() => handleLinkClick('/')}
              className="text-gray-700 hover:text-green-600 font-medium transition-colors"
            >
              Produtos
            </button>
            <button
              onClick={() => handleLinkClick('/cart')}
              className="relative text-gray-700 hover:text-green-600 font-medium transition-colors"
            >
              <div className="flex items-center gap-1">
                <ShoppingCartIcon className="h-6 w-6" />
                <span>Carrinho</span>
                {getTotalItems() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </div>
            </button>

            {user ? (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 text-gray-700">
                  <UserIcon className="h-5 w-5" />
                  <span className="font-medium">{user.name}</span>
                </div>
                {/* Link Admin (apenas se usuário for admin) */}
                {(user.email === 'admin@agroconstrucao.com.br' || user.isAdmin) && (
                  <button
                    onClick={() => handleLinkClick('/admin/banners')}
                    className="text-gray-700 hover:text-green-600 font-medium transition-colors text-sm"
                  >
                    Admin
                  </button>
                )}
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-green-600 font-medium transition-colors"
                >
                  Sair
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <button
                  onClick={() => handleLinkClick('/login')}
                  className="text-gray-700 hover:text-green-600 font-medium transition-colors"
                >
                  Entrar
                </button>
                <button
                  onClick={() => handleLinkClick('/register')}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Cadastrar
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-gray-200">
            <button
              onClick={() => handleLinkClick('/')}
              className="block text-gray-700 hover:text-green-600 font-medium w-full text-left"
            >
              Produtos
            </button>
            <button
              onClick={() => handleLinkClick('/cart')}
              className="block text-gray-700 hover:text-green-600 font-medium w-full text-left"
            >
              <div className="flex items-center gap-2">
                <ShoppingCartIcon className="h-5 w-5" />
                <span>Carrinho</span>
                {getTotalItems() > 0 && (
                  <span className="bg-green-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                    {getTotalItems()}
                  </span>
                )}
              </div>
            </button>
            {user ? (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-gray-700">
                  <UserIcon className="h-5 w-5" />
                  <span className="font-medium">{user.name}</span>
                </div>
                {/* Link Admin (apenas se usuário for admin) */}
                {(user.email === 'admin@agroconstrucao.com.br' || user.isAdmin) && (
                  <button
                    onClick={() => {
                      handleLinkClick('/admin/banners');
                      setMobileMenuOpen(false);
                    }}
                    className="block text-gray-700 hover:text-green-600 font-medium w-full text-left"
                  >
                    Admin
                  </button>
                )}
                <button
                  onClick={() => {
                    handleLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="block text-gray-700 hover:text-green-600 font-medium w-full text-left"
                >
                  Sair
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <button
                  onClick={() => handleLinkClick('/login')}
                  className="block text-gray-700 hover:text-green-600 font-medium w-full text-left"
                >
                  Entrar
                </button>
                <button
                  onClick={() => handleLinkClick('/register')}
                  className="block bg-green-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-green-700 text-center w-full"
                >
                  Cadastrar
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
