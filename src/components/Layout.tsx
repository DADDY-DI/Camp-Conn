import { Outlet, Navigate, Link, useLocation } from 'react-router-dom'
import { LogOut, Home, Users, MessageSquare, Calendar, Star } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'

export default function Layout() {
    const { user, isLoading, signOut } = useAuth()
    const location = useLocation()

    if (isLoading) {
        return (
            <div className="flex h-screen w-full items-center justify-center bg-background">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
        )
    }

    if (!user) {
        return <Navigate to="/auth" />
    }

    const navItems = [
        { name: 'Dashboard', path: '/', icon: Home },
        { name: 'Conn', path: '/conn', icon: Users },
        { name: 'Messages', path: '/messages', icon: MessageSquare },
        { name: 'Events', path: '/events', icon: Calendar },
        { name: 'Talents', path: '/talents', icon: Star },
    ]

    return (
        <div className="flex h-screen w-full bg-background md:flex-row flex-col">
            {/* Sidebar / Bottom Nav */}
            <nav className="border-r border-border bg-card md:w-64 md:flex-col flex flex-row items-center justify-between md:justify-start p-4 md:py-6 w-full fixed bottom-0 md:relative z-10 md:h-screen h-[4.5rem]">
                <div className="hidden md:flex flex-col items-center mb-10 w-full px-4 text-center">
                    <div className="h-12 w-12 rounded-full bg-primary/20 flex items-center justify-center mb-3">
                        <span className="text-xl font-bold text-primary">C</span>
                    </div>
                    <h2 className="text-lg font-bold text-foreground">Camp Conn</h2>
                    <Link to="/profile" className="text-xs text-primary hover:underline mt-1 truncate w-full px-2" title={user.email}>
                        {user.email} (Profile)
                    </Link>
                </div>

                <ul className="flex md:flex-col flex-row items-center w-full justify-around md:gap-2">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path
                        return (
                            <li key={item.name} className="w-full">
                                <Link
                                    to={item.path}
                                    className={`flex flex-col md:flex-row items-center md:px-4 py-2 md:py-3 rounded-xl transition-all ${isActive
                                        ? 'bg-primary text-primary-foreground shadow-md shadow-primary/20'
                                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                                        }`}
                                >
                                    <item.icon className={`h-6 w-6 md:h-5 md:w-5 md:mr-3 ${isActive ? 'text-primary-foreground' : ''}`} />
                                    <span className="text-[0.65rem] mt-1 md:mt-0 md:text-sm font-medium">{item.name}</span>
                                </Link>
                            </li>
                        )
                    })}
                </ul>

                <div className="hidden md:flex mt-auto w-full px-2">
                    <button
                        onClick={signOut}
                        className="flex w-full items-center px-4 py-3 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-xl transition-colors"
                    >
                        <LogOut className="mr-3 h-5 w-5" />
                        Sign Out
                    </button>
                </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto pb-20 md:pb-0 relative z-0">
                <div className="mx-auto max-w-5xl p-4 md:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    )
}
