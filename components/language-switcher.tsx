"use client"

import React from "react"
import { useLanguage, Language } from "@/context/language-context"
import { Globe } from "lucide-react"

export function LanguageSwitcher() {
    const { language, setLanguage } = useLanguage()

    return (
        <div className="inline-flex items-center p-1 rounded-xl bg-slate-900/80 border border-white/15 backdrop-blur-md shadow-inner text-xs">
            <button
                onClick={() => setLanguage("en")}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all duration-200 flex items-center gap-1.5 ${language === "en"
                        ? "bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-sm"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
            >
                <span>🇬🇧</span>
                <span>EN</span>
            </button>

            <button
                onClick={() => setLanguage("so")}
                className={`px-2.5 py-1 rounded-lg font-bold transition-all duration-200 flex items-center gap-1.5 ${language === "so"
                        ? "bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 shadow-sm"
                        : "text-slate-300 hover:text-white hover:bg-white/5"
                    }`}
            >
                <span>🇸🇴</span>
                <span>SO</span>
            </button>
        </div>
    )
}
