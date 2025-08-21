import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FileText, Layout, User, LogOut, ChevronDown, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { useAuth } from '../contexts/authContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const navigate = useNavigate();
  const { user, signInWithGoogle, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };
  const handleMyResume = () => {
    navigate('/myresume');
  };

  const getInitials = (email) => {
    if (!email) return '';
    const parts = email.split('@')[0].split('.');
    return parts.map(part => part[0].toUpperCase()).join('');
  };

  const handleProfile = () => {
    navigate('/profile');
  };

  return (
    <header className="border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <FileText className="h-6 w-6 text-primary" />
            <span className="font-bold text-xl">ATS Resume</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {/* Remove handleTemplatesClick to make it freely accessible */}
            <Link 
              to="/templates" 
              className="flex items-center space-x-1 hover:text-primary"
            >
              <Layout className="h-4 w-4" />
              <span>Templates</span>
            </Link>

            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger className="focus:outline-none">
                  <div className="flex items-center space-x-2">
                    <Avatar className="h-8 w-8 ring-2 ring-primary/10">
                      <AvatarImage src={user.photoURL} />
                      <AvatarFallback className="bg-primary/5 text-sm font-medium">
                        {getInitials(user.email)}
                      </AvatarFallback>
                    </Avatar>
                    <ChevronDown className="h-4 w-4 text-gray-500" />
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <div className="px-2 py-1.5 text-sm text-gray-500 truncate">
                    {user.email}
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="cursor-pointer flex items-center"
                    onClick={handleProfile}
                  >
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </DropdownMenuItem>
                  
                  <DropdownMenuItem 
                    className="cursor-pointer flex items-center text-red-600"
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={signInWithGoogle}>Sign In with Google</Button>
            )}
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            className="md:hidden fixed inset-0 z-50 bg-gray-900 bg-opacity-50 flex items-end"
            onClick={() => setIsMenuOpen(false)}
          >
            <div
              className="bg-white w-full max-h-[80vh] overflow-y-auto p-6 rounded-t-2xl shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <nav className="flex flex-col space-y-4">
                {/* Remove handleTemplatesClick here too */}
                <Link
                  to="/templates"
                  className="flex items-center space-x-2 hover:text-primary"
                >
                  <Layout className="h-4 w-4" />
                  <span>Templates</span>
                </Link>

                {user ? (
                  <div className="pt-4 border-t space-y-3">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-10 w-10 ring-2 ring-primary/10">
                        <AvatarImage src={user?.photoURL} />
                        <AvatarFallback className="bg-primary/5">
                          {getInitials(user.email)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start" 
                      onClick={handleProfile}
                    >
                      <User className="mr-2 h-4 w-4" />
                      Profile
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full justify-start text-red-600" 
                      onClick={handleLogout}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </Button>
                  </div>
                ) : (
                  <Button onClick={signInWithGoogle} className="w-full">
                    Sign In with Google
                  </Button>
                )}
              </nav>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
export default Header;