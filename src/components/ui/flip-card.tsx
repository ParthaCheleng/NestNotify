'use client';

import { cn } from '@/lib/utils';
import { ArrowRight, Code2, Copy, Rocket, Zap } from 'lucide-react';
import { useState } from 'react';

export interface CardFlipProps {
    title?: string;
    subtitle?: string;
    description?: string;
    features?: string[];
    color?: string;
    icon?: React.ReactNode;
}

export default function CardFlip({
    title = 'Build MVPs Fast',
    subtitle = 'Launch your idea in record time',
    description = 'Copy, paste, customize—and launch your MVP faster than ever with our developer-first component library.',
    features = [
        'Copy & Paste Ready',
        'Developer-First',
        'MVP Optimized',
        'Zero Setup Required',
    ],
    color = '#10b981', // Emerald 500 default
    icon = <Rocket className="h-6 w-6 text-white" />
}: CardFlipProps) {
    const [isFlipped, setIsFlipped] = useState(false);

    return (
        <div
            style={{
                ['--primary' as any]: color ?? '#10b981',
            }}
            className="group relative h-[360px] w-full max-w-[350px] [perspective:2000px] z-20"
            onMouseEnter={() => setIsFlipped(true)}
            onMouseLeave={() => setIsFlipped(false)}
        >
            <div
                className={cn(
                    'relative h-full w-full',
                    '[transform-style:preserve-3d]',
                    'transition-all duration-700',
                    isFlipped
                        ? '[transform:rotateY(180deg)]'
                        : '[transform:rotateY(0deg)]',
                )}
            >
                {/* Front of card */}
                <div
                    className={cn(
                        'absolute inset-0 h-full w-full',
                        '[transform:rotateY(0deg)] [backface-visibility:hidden]',
                        'overflow-hidden rounded-2xl',
                        'bg-[#0a0a0a]',
                        'border border-[#222]',
                        'shadow-lg dark:shadow-xl',
                        'transition-all duration-700',
                        'group-hover:shadow-[0_0_30px_var(--primary)]',
                        'group-hover:border-[var(--primary)]',
                        isFlipped ? 'opacity-0' : 'opacity-100',
                    )}
                >
                    {/* Background gradient effect */}
                    <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,var(--primary)_0%,transparent_70%)]" />

                    {/* Animated code blocks & Icon Center Wrapper */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center -mt-6">
                        <div className="relative flex h-[100px] w-[200px] flex-col items-center justify-center mb-6">
                            {/* Central icon */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div
                                    className={cn(
                                        'h-20 w-20 rounded-2xl flex items-center justify-center',
                                        'bg-[var(--primary)]/20 border border-[var(--primary)]/50',
                                        'shadow-[0_0_20px_var(--primary)]/50',
                                        'transition-all duration-500 group-hover:scale-110 group-hover:rotate-12',
                                    )}
                                    style={{ color: 'var(--primary)' }}
                                >
                                    {icon}
                                </div>
                            </div>
                        </div>

                        <h3 className="text-2xl font-bold tracking-tight text-white mb-2 text-center px-4">
                            {title}
                        </h3>
                        <p className="line-clamp-2 text-sm text-gray-400 text-center px-6">
                            {subtitle}
                        </p>
                    </div>
                </div>

                {/* Back of card */}
                <div
                    className={cn(
                        'absolute inset-0 h-full w-full',
                        '[transform:rotateY(180deg)] [backface-visibility:hidden]',
                        'rounded-2xl p-6',
                        'bg-[#111]',
                        'border border-[#222]',
                        'shadow-lg',
                        'flex flex-col',
                        'transition-all duration-700',
                        'group-hover:border-[var(--primary)]',
                        !isFlipped ? 'opacity-0' : 'opacity-100',
                    )}
                >
                    {/* Background gradient */}
                    <div className="absolute inset-0 rounded-2xl opacity-5 bg-[radial-gradient(circle_at_center,var(--primary)_0%,transparent_100%)]" />

                    <div className="relative z-10 flex-1 space-y-5">
                        <div className="space-y-2">
                            <div className="mb-4 flex items-center gap-3">
                                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--primary)]/20 border border-[var(--primary)]/50 text-[var(--primary)]">
                                    {icon}
                                </div>
                                <h3 className="text-lg leading-snug font-bold tracking-tight text-white transition-all duration-500 ease-out group-hover:translate-y-[-2px]">
                                    {title}
                                </h3>
                            </div>
                            <p className="text-sm tracking-tight text-gray-400 transition-all duration-500 ease-out group-hover:translate-y-[-2px]">
                                {description}
                            </p>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-[#333]">
                            {features.map((feature, index) => {
                                const icons = [Copy, Code2, Rocket, Zap];
                                const IconComponent = icons[index % icons.length];

                                return (
                                    <div
                                        key={feature}
                                        className="flex items-center gap-3 text-sm text-gray-300 transition-all duration-500"
                                        style={{
                                            transform: isFlipped
                                                ? 'translateX(0)'
                                                : 'translateX(-10px)',
                                            opacity: isFlipped ? 1 : 0,
                                            transitionDelay: `${index * 100 + 100}ms`
                                        }}
                                    >
                                        <div className="bg-[var(--primary)]/20 border border-[var(--primary)]/30 text-[var(--primary)] flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-md">
                                            <IconComponent className="h-3 w-3" />
                                        </div>
                                        <span className="font-medium">{feature}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
