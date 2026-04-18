import { Search, Bell, ChevronDown, ArrowLeft } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import NotificationsDropdown from './NotificationsDropdown';
import { useAuth } from '../../context/AuthContext';

function Header() {
    const [isFocused, setIsFocused] = useState(false);
    const [showNotifications, setShowNotifications] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [query, setQuery] = useState('');
    const onSearch = (e: FormEvent) => {
        e.preventDefault();
        if (query.trim()) navigate(`/courses?q=${encodeURIComponent(query.trim())}`);
    };

    const isCourseDetail = location.pathname.startsWith('/course/');

    return (
        <header className="flex items-center justify-between px-6 py-4 bg-white sticky top-0 z-30 border-b border-gray-100">
            {isCourseDetail ? (
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-700 hover:text-indigo-600 transition-colors group"
                >
                    <div className="p-2 rounded-xl group-hover:bg-gray-50 transition-colors">
                        <ArrowLeft size={22} strokeWidth={2.5} />
                    </div>
                    <span className="text-xl font-bold tracking-tight">Back</span>
                </button>
            ) : (
                <form onSubmit={onSearch} className={`relative flex items-center transition-all duration-300 ${isFocused ? 'w-full md:w-2/5' : 'w-full md:w-1/3'}`}>
                    <div className="absolute left-4 text-gray-400"><Search size={18} strokeWidth={2.5} /></div>
                    <input
                        type="text"
                        value={query}
                        onChange={e => setQuery(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        placeholder="Search for courses, mentors..."
                        className="w-full bg-gray-100 border-none rounded-2xl py-3 pl-12 pr-4 text-sm font-medium placeholder:text-gray-400 focus:ring-2 focus:ring-indigo-500/20 focus:bg-white outline-none"
                    />
                </form>
            )}

            <div className="flex items-center gap-6">
                <div className="flex items-center gap-4 pl-4">
                    {user && (
                        <div className="relative">
                            <button
                                onClick={() => setShowNotifications(!showNotifications)}
                                className={`relative p-2 text-gray-500 hover:bg-gray-50 rounded-xl transition-colors group ${showNotifications ? 'bg-gray-50' : ''}`}
                            >
                                <Bell size={22} />
                                <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 bg-yellow-400 border-2 border-white rounded-full"></span>
                            </button>
                            {showNotifications && <NotificationsDropdown />}
                        </div>
                    )}

                    {user ? (
                        <button onClick={logout} className="flex items-center gap-3 p-1 pr-3 hover:bg-gray-50 rounded-2xl transition-all group">
                            <div className="w-10 h-10 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold border-2 border-white shadow-sm overflow-hidden">
                                {user.avatar
                                    ? <img src={user.avatar} alt={user.firstName} className="w-full h-full object-cover" />
                                    : <span>{user.firstName[0]}{user.lastName[0]}</span>}
                            </div>
                            <div className="text-left hidden sm:block">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Account</p>
                                <div className="flex items-center gap-1">
                                    <span className="text-sm font-black text-gray-800">{user.firstName} • Logout</span>
                                    <ChevronDown size={14} className="text-gray-400" />
                                </div>
                            </div>
                        </button>
                    ) : (
                        <button
                            onClick={() => navigate('/login')}
                            className="flex items-center gap-3 p-1 pr-3 hover:bg-gray-50 rounded-2xl transition-all group"
                        >
                            <div className="w-10 h-10 bg-gray-200 rounded-full" />
                            <div className="text-left hidden sm:block">
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-none mb-1">Account</p>
                                <span className="text-sm font-black text-gray-800">Login/Sign up</span>
                            </div>
                        </button>
                    )}
                </div>
            </div>
        </header>
    );
}

export default Header;