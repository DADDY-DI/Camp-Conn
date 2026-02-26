import { Users } from 'lucide-react'

export default function Conn() {
    return (
        <div className="space-y-6 flex flex-col items-center justify-center h-full">
            <div className="flex flex-col items-center text-center">
                <div className="bg-primary/20 p-6 rounded-full mb-6">
                    <Users className="h-16 w-16 text-primary" />
                </div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Discover Connections</h1>
                <p className="text-muted-foreground max-w-md">
                    Swipe through student profiles to find like-minded people at MSRUAS.
                </p>
            </div>
        </div>
    )
}
