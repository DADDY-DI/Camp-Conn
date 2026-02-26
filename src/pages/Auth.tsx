import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import { Mail, Lock, AlertCircle } from 'lucide-react'

export default function Auth() {
    const { user, isLoading } = useAuth()
    const [isLogin, setIsLogin] = useState(true)
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [successMsg, setSuccessMsg] = useState('')

    if (isLoading) {
        return <div className="flex h-screen w-full items-center justify-center">Loading...</div>
    }

    if (user) {
        return <Navigate to="/" />
    }

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setSuccessMsg('')

        // Domain validation
        if (!email.toLowerCase().endsWith('@msruas.ac.in') && !isLogin) {
            setError('Only @msruas.ac.in emails are allowed to sign up.')
            return
        }

        setLoading(true)

        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({
                    email,
                    password,
                })
                if (error) throw error
            } else {
                const { error } = await supabase.auth.signUp({
                    email,
                    password,
                    options: {
                        emailRedirectTo: window.location.origin
                    }
                })
                if (error) throw error
                setSuccessMsg('Check your email for the confirmation link.')
            }
        } catch (err: any) {
            setError(err.message || 'An error occurred during authentication')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen w-full items-center justify-center bg-background p-4 sm:p-8">
            <div className="w-full max-w-md bg-card border-[1px] border-border rounded-2xl shadow-xl overflow-hidden">
                <div className="p-8">
                    <div className="mb-8 text-center">
                        <h1 className="text-3xl font-extrabold text-primary mb-2">Camp Conn</h1>
                        <p className="text-muted-foreground text-sm">
                            Exclusive student networking for MSRUAS
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 rounded-lg bg-destructive/15 p-4 text-sm text-destructive flex items-center shadow-inner">
                            <AlertCircle className="w-5 h-5 mr-3 shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    {successMsg && (
                        <div className="mb-6 rounded-lg bg-green-500/15 p-4 text-sm text-green-500 flex items-center shadow-inner">
                            <span>{successMsg}</span>
                        </div>
                    )}

                    <form onSubmit={handleAuth} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                                University Email
                            </label>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                    <Mail className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="block w-full rounded-xl border border-border bg-input/50 pl-11 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm"
                                    placeholder="student@msruas.ac.in"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-foreground mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                    <Lock className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full rounded-xl border border-border bg-input/50 pl-11 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all shadow-sm"
                                    placeholder="••••••••"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative flex w-full justify-center rounded-xl bg-primary py-3.5 px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background disabled:opacity-70 transition-all shadow-md shadow-primary/20"
                        >
                            {loading ? 'Processing...' : isLogin ? 'Sign In' : 'Sign Up'}
                        </button>
                    </form>

                    <div className="mt-8 text-center">
                        <button
                            type="button"
                            onClick={() => {
                                setIsLogin(!isLogin)
                                setError('')
                                setSuccessMsg('')
                            }}
                            className="text-sm font-medium text-primary hover:text-primary/80 transition-colors mb-6"
                        >
                            {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
                        </button>

                        <div className="relative mb-6">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-border"></div>
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={async () => {
                                try {
                                    const { error } = await supabase.auth.signInWithOAuth({
                                        provider: 'azure',
                                        options: {
                                            scopes: 'email profile',
                                        }
                                    })
                                    if (error) throw error
                                } catch (err: any) {
                                    setError(err.message || 'Failed to login with Microsoft')
                                }
                            }}
                            className="flex w-full items-center justify-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground hover:bg-secondary transition-all shadow-sm"
                        >
                            <svg className="h-5 w-5" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg">
                                <path fill="#f25022" d="M0 0h10v10H0z" />
                                <path fill="#7fba00" d="M11 0h10v10H11z" />
                                <path fill="#00a4ef" d="M0 11h10v10H0z" />
                                <path fill="#ffb900" d="M11 11h10v10H11z" />
                            </svg>
                            Microsoft Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
