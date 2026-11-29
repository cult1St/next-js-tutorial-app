import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../../auth_layouts.css";
import Link from "next/link";
import DateYear from "@/app/components/DateYear";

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
        <html
            lang="en"
            className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
        >
            <body>

                <>
                    <a className="skip-link" href="#main">
                        Skip to content
                    </a>
                    <div className="dashboard-layout">
                        {/* Sidebar becomes a reusable component in React. */}
                        <aside className="sidebar">
                            <a className="brand" href="login.html">
                                <span className="brand-mark" aria-hidden="true">
                                    ✳
                                </span>
                                luma<span className="brand-dot">.</span>
                            </a>
                            <p className="nav-label">YOUR WORKSPACE</p>
                            <nav className="side-nav" aria-label="Dashboard navigation">
                                <a className="active" href="dashboard.html" aria-current="page">
                                    <span>▦</span> Overview
                                </a>
                                <a href="#courses">
                                    <span>▤</span> My learning
                                    <small>3</small>
                                </a>
                                <a href="#activity">
                                    <span>◷</span> Activity
                                </a>
                                <a href="#goals">
                                    <span>◎</span> My goals
                                </a>
                            </nav>
                            <div className="sidebar-note">
                                <span>✦</span>
                                <h3>A little every day.</h3>
                                <p>Fifteen minutes today is better than someday.</p>
                                <a href="#courses">Find your focus ↗</a>
                            </div>
                            <div className="sidebar-user">
                                <span className="avatar">AO</span>
                                <div>
                                    <strong>Amara Okafor</strong>
                                    <small>Student account</small>
                                </div>
                                <a href="login.html" aria-label="Return to demo login">
                                    ↗
                                </a>
                            </div>
                        </aside>
                        <div className="dashboard-content">
                            <header className="dashboard-header">
                                <p>
                                    Workspace <span>/</span> <strong>Overview</strong>
                                </p>
                                <div>
                                    <span className="demo-pill">DEMO ACCOUNT</span>
                                    <a
                                        className="avatar small-avatar"
                                        href="#profile"
                                        aria-label="View sample profile"
                                    >
                                        AO
                                    </a>
                                </div>
                            </header>
                            <main className="dashboard-main" id="main">
                              
                              {children}
                                <footer className="dashboard-footer">
                                    <span >© <DateYear /> Luma. Keep growing.</span>
                                    <span>Made for your next big thing. ✦</span>
                                </footer>
                            </main>
                        </div>
                    </div>
                </>


            </body>
        </html>
    );
}
