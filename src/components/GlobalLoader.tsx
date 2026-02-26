"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import KineticDotsLoader from "./ui/kinetic-dots-loader";

export function GlobalLoader({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Artificial delay to showcase the loader
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500); // 2.5 seconds

        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            <AnimatePresence>
                {isLoading && (
                    <motion.div
                        key="loader"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, filter: "blur(10px)", scale: 1.05 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#030303]"
                    >
                        <KineticDotsLoader />
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="mt-8 flex flex-col items-center gap-2"
                        >
                            <h2 className="text-white font-bold text-xl tracking-tight">Nest<span className="text-emerald-400">Notify</span></h2>
                            <p className="text-cyan-400/80 font-medium tracking-widest text-xs uppercase">
                                Initializing Ecosystem...
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {children}
        </>
    );
}
