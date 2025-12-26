import { Search, Bell, BookHeart } from "lucide-react";

export function Header() {
    return (
        <header className="h-20 border-b border-gray-100 dark:border-border bg-white dark:bg-background px-8 flex items-center justify-between sticky top-0 z-10">
            {/* Left: Breadcrumb */}
            <div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-foreground">My Wellness Journey</h1>
                <p className="text-xs text-gray-400 mt-0.5">Welcome back, Sarah</p>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-6">
                {/* Search */}
                <div className="relative hidden lg:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search scriptures or topics..."
                        className="pl-10 pr-4 py-2.5 bg-gray-50 dark:bg-accent border-none rounded-xl text-sm w-64 focus:ring-2 focus:ring-primary/20 focus:outline-none text-gray-600 dark:text-foreground placeholder:text-gray-400"
                    />
                </div>

                <div className="h-8 w-px bg-gray-100 dark:bg-border hidden lg:block" />

                {/* Icons */}
                <div className="flex items-center gap-4">
                    <button className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-900/20 text-amber-500 flex items-center justify-center hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-colors" title="Verse of the Day">
                        <BookHeart size={20} />
                    </button>

                    <button className="relative w-10 h-10 rounded-full bg-gray-50 dark:bg-accent text-gray-500 dark:text-muted-foreground flex items-center justify-center hover:bg-gray-100 dark:hover:bg-accent/80 transition-colors">
                        <Bell size={20} />
                        <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-background" />
                    </button>

                    {/* Profile */}
                    <div className="flex items-center gap-3 pl-2">
                        <div className="w-10 h-10 rounded-full bg-primary/20 border-2 border-white dark:border-background shadow-sm overflow-hidden">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" alt="User" className="w-full h-full" />
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}
