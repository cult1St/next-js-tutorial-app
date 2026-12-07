"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../auth-context";
import DateYear from "./DateYear";

type UserLayoutProps = {
    children: React.ReactNode;
    geistSans: any;
    geistMono: any;
};

export default function UserLayout({ children, geistSans, geistMono }: UserLayoutProps) {
    const { isAuthenticated, loading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!loading && !isAuthenticated) {
            router.replace("/auth/login");
        }
    }, [loading, isAuthenticated, router]);

    if (loading) {
        return <div className="loading">Loading...</div>;
    }

    if (!isAuthenticated) {
        return null;
    }

    // Do NOT render <html>/<body> here — root layout already owns the document.
    // Nesting them remounts the tree and loops auth init.
    return (
        <div className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
            <a className="skip-link" href="#main">
                Skip to content
            </a>
            <div className="dashboard-layout">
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
                            <span>
                                © <DateYear /> Luma. Keep growing.
                            </span>
                            <span>Made for your next big thing. ✦</span>
                        </footer>
                    </main>
                </div>
            </div>
        </div>
    );
}
