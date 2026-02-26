"use client";
import Image from "next/image";
import React, { useState } from "react";
import { cn } from "@/lib/utils";

export const Card = React.memo(
    ({
        card,
        index,
        hovered,
        setHovered,
    }: {
        card: any;
        index: number;
        hovered: number | null;
        setHovered: React.Dispatch<React.SetStateAction<number | null>>;
    }) => (
        <div
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
            className={cn(
                "rounded-2xl relative bg-[#0a0a0a] border border-[#222] overflow-hidden min-h-[460px] w-full transition-all duration-300 ease-out group flex flex-col hover:border-[#444]",
                hovered !== null && hovered !== index && "blur-sm scale-[0.98]"
            )}
        >
            {/* Background Image Container */}
            <div className="absolute inset-0 h-[220px] w-full z-0 overflow-hidden">
                <Image
                    src={card.src}
                    alt={card.title}
                    fill
                    className="object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0a]/80 to-[#0a0a0a]" />
            </div>

            {/* Main Content Area */}
            <div className="relative z-10 flex flex-col h-full flex-1 p-6 pt-[180px]">
                {card.content}
            </div>
        </div>
    )
);

Card.displayName = "Card";

export type CardData = {
    title: string;
    src: string;
    content?: React.ReactNode;
};

export function FocusCards({ cards }: { cards: CardData[] }) {
    const [hovered, setHovered] = useState<number | null>(null);

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {cards.map((card, index) => (
                <Card
                    key={card.title + index}
                    card={card}
                    index={index}
                    hovered={hovered}
                    setHovered={setHovered}
                />
            ))}
        </div>
    );
}
