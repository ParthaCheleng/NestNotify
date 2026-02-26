"use client";

import {
    LayoutDashboard,
    Briefcase,
    FileSearch,
    FileText,
    Layers,
    Settings,
    CheckCircle,
    Home,
    BookmarkPlus
} from "lucide-react";
import { NavBar } from "@/components/ui/tubelight-navbar";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
    { name: "Home", url: "/", icon: Home },
    { name: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
    { name: "Jobs", url: "/jobs", icon: Briefcase },
    { name: "Saved", url: "/saved", icon: BookmarkPlus },
    { name: "Analyze JD", url: "/analyze", icon: FileSearch },
    { name: "Resume", url: "/resume", icon: FileText },
    { name: "Applications", url: "/applications", icon: Layers },
    { name: "Settings", url: "/settings", icon: Settings },
    { name: "Proof", url: "/proof", icon: CheckCircle },
];

export function NavigationDock() {
    const pathname = usePathname();

    return <NavBar items={NAV_ITEMS} activePage={pathname ?? "/"} />;
}
