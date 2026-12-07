import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../../auth_layouts.css";
import UserLayout from "@/app/components/UserLayout";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Auth -- Page",
    description: "handles authentication and the rest routes",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <UserLayout geistSans={geistSans} geistMono={geistMono}>
            {children}
        </UserLayout>
    )
}
