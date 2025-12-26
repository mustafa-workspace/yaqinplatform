"use client";

import { createContext, useContext, useEffect, useState } from "react";

type AccentColor = "teal" | "gold" | "blue";

interface AccentContextType {
    accent: AccentColor;
    setAccent: (accent: AccentColor) => void;
}

const AccentContext = createContext<AccentContextType | undefined>(undefined);

export function AccentProvider({ children }: { children: React.ReactNode }) {
    const [accent, setAccent] = useState<AccentColor>("teal");

    useEffect(() => {
        // Load from local storage if available
        const savedAccent = localStorage.getItem("accent-color") as AccentColor;
        if (savedAccent) {
            setAccent(savedAccent);
        }
    }, []);

    useEffect(() => {
        // Apply to html element
        const root = window.document.documentElement;
        root.setAttribute("data-accent", accent);
        localStorage.setItem("accent-color", accent);
    }, [accent]);

    return (
        <AccentContext.Provider value={{ accent, setAccent }}>
            {children}
        </AccentContext.Provider>
    );
}

export function useAccent() {
    const context = useContext(AccentContext);
    if (context === undefined) {
        throw new Error("useAccent must be used within an AccentProvider");
    }
    return context;
}
