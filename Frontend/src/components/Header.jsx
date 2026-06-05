//import React from "react";
import { Bell } from "lucide-react";

export default function Header() {
    return (
        <header className="w-full h-24 bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl px-8 flex items-center justify-between shadow-2xl">

            {/* ESQUERDA */}
            <div>
                <h1 className="text-3xl font-black italic tracking-tight text-white">
                    AEROCODE
                </h1>
            </div>

            {/* NOTIFICAÇÃO */}
            <button className="
                bg-white/5
                p-3

                rounded-2xl

                border
                border-white/10

                hover:bg-white/10

                transition
            ">
                <Bell size={20} />
            </button>

        </header>

    );
}