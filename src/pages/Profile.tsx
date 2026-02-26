import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { supabase } from '../lib/supabase'
import { User, Mail, GraduationCap, Building2, Save } from 'lucide-react'

interface Profile {
    full_name: string | null
    avatar_url: string | null
    bio: string | null
    branch: string | null
    graduation_year: number | null
}

export default function Profile() {
    const { user } = useAuth()
    const [profile, setProfile] = useState<Profile>({
        full_name: '',
        avatar_url: '',
        bio: '',
        branch: '',
        graduation_year: new Date().getFullYear(),
    })
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [message, setMessage] = useState({ type: '', text: '' })

    useEffect(() => {
        async function getProfile() {
            if (!user) return

            try {
                const { data, error } = await supabase
                    .from('profiles')
                    .select('full_name, avatar_url, bio, branch, graduation_year')
                    .eq('id', user.id)
                    .single()

                if (error) {
                    throw error
                }

                if (data) {
                    setProfile({
                        full_name: data.full_name || '',
                        avatar_url: data.avatar_url || '',
                        bio: data.bio || '',
                        branch: data.branch || '',
                        graduation_year: data.graduation_year || new Date().getFullYear(),
                    })
                }
            } catch (error: any) {
                console.error('Error loading profile:', error.message)
            } finally {
                setLoading(false)
            }
        }

        getProfile()
    }, [user])

    const updateProfile = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!user) return

        setSaving(true)
        setMessage({ type: '', text: '' })

        try {
            const { error } = await supabase
                .from('profiles')
                .update({
                    full_name: profile.full_name,
                    avatar_url: profile.avatar_url,
                    bio: profile.bio,
                    branch: profile.branch,
                    graduation_year: profile.graduation_year,
                })
                .eq('id', user.id)

            if (error) throw error
            setMessage({ type: 'success', text: 'Profile updated successfully!' })
        } catch (error: any) {
            setMessage({ type: 'error', text: error.message || 'Error updating profile' })
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center items-center h-full">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto space-y-6 pb-8">
            <header className="mb-8">
                <h1 className="text-3xl font-bold tracking-tight">Your Profile</h1>
                <p className="text-muted-foreground mt-1">
                    Complete your profile so other students can discover you on Conn.
                </p>
            </header>

            {message.text && (
                <div className={`p-4 rounded-xl flex items-center shadow-inner mb-6 ${message.type === 'success' ? 'bg-green-500/15 text-green-500' : 'bg-destructive/15 text-destructive'}`}>
                    {message.text}
                </div>
            )}

            <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
                <div className="flex items-center space-x-6 mb-8">
                    <div className="h-24 w-24 rounded-full bg-secondary flex items-center justify-center overflow-hidden border-2 border-primary/20">
                        {profile.avatar_url ? (
                            <img src={profile.avatar_url} alt="Avatar" className="h-full w-full object-cover" />
                        ) : (
                            <User className="h-10 w-10 text-muted-foreground" />
                        )}
                    </div>
                    <div>
                        <h2 className="text-xl font-semibold">{profile.full_name || 'Anonymous Student'}</h2>
                        <p className="text-muted-foreground flex items-center mt-1 text-sm">
                            <Mail className="w-4 h-4 mr-2" />
                            {user?.email}
                        </p>
                    </div>
                </div>

                <form onSubmit={updateProfile} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">Full Name</label>
                            <input
                                type="text"
                                value={profile.full_name || ''}
                                onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                                className="w-full rounded-xl border border-border bg-input/50 px-4 py-2.5 text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">Avatar URL (Optional)</label>
                            <input
                                type="url"
                                value={profile.avatar_url || ''}
                                onChange={(e) => setProfile({ ...profile, avatar_url: e.target.value })}
                                className="w-full rounded-xl border border-border bg-input/50 px-4 py-2.5 text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                placeholder="https://..."
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">Branch / Department</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Building2 className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <input
                                    type="text"
                                    value={profile.branch || ''}
                                    onChange={(e) => setProfile({ ...profile, branch: e.target.value })}
                                    className="w-full rounded-xl border border-border bg-input/50 pl-10 pr-4 py-2.5 text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                    placeholder="Computer Science, BBA..."
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground">Graduation Year</label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <GraduationCap className="h-4 w-4 text-muted-foreground" />
                                </div>
                                <input
                                    type="number"
                                    min="2020"
                                    max="2030"
                                    value={profile.graduation_year || ''}
                                    onChange={(e) => setProfile({ ...profile, graduation_year: parseInt(e.target.value) })}
                                    className="w-full rounded-xl border border-border bg-input/50 pl-10 pr-4 py-2.5 text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Short Bio</label>
                        <textarea
                            value={profile.bio || ''}
                            onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                            rows={4}
                            className="w-full rounded-xl border border-border bg-input/50 px-4 py-3 text-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none"
                            placeholder="Tell others a bit about yourself, interests, tech stack, etc."
                        />
                    </div>

                    <div className="flex justify-end pt-4">
                        <button
                            type="submit"
                            disabled={saving}
                            className="group flex items-center rounded-xl bg-primary px-6 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all shadow-md shadow-primary/20 disabled:opacity-70"
                        >
                            {saving ? (
                                <div className="h-4 w-4 border-2 border-white/20 border-t-white animate-spin rounded-full mr-2" />
                            ) : (
                                <Save className="h-4 w-4 mr-2" />
                            )}
                            {saving ? 'Saving...' : 'Save Profile'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}
