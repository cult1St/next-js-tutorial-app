import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/app/auth_layouts.css";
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
                    <div className="auth-layout">
                        {/* Brand panel: reusable across login and registration. */}
                        <aside className="auth-brand">
                            <a className="brand" href="login.html">
                                <span className="brand-mark" aria-hidden="true">
                                    ✳
                                </span>
                                luma<span className="brand-dot">.</span>
                            </a>
                            <div className="brand-copy">
                                <p className="eyebrow">A LITTLE CURIOUS. A LOT OF POTENTIAL.</p>
                                <h1>
                                    Big ideas.
                                    <br />
                                    Small steps.
                                    <br />
                                    <em>Your pace.</em>
                                </h1>
                                <p>
                                    A calmer space to learn something new,
                                    <br />
                                    build your skills, and keep moving forward.
                                </p>
                            </div>
                            <div className="study-art" aria-hidden="true">
                                <div className="orbit orbit-one" />
                                <div className="orbit orbit-two" />
                                <div className="art-window">
                                    <div className="window-top">
                                        <i />
                                        <i />
                                        <i />
                                        <span>YOUR NEXT CHAPTER</span>
                                    </div>
                                    <div className="art-window-body">
                                        <span className="art-icon">✦</span>
                                        <h3>
                                            A little progress.
                                            <br />
                                            Every single day.
                                        </h3>
                                        <div className="art-progress">
                                            <span />
                                        </div>
                                        <p>YOU'RE CLOSER THAN YOU THINK</p>
                                    </div>
                                </div>
                                <div className="floating-badge">
                                    <span>✓</span>
                                    <div>
                                        <strong>One step forward</strong>
                                        <small>That's how great things start.</small>
                                    </div>
                                </div>
                            </div>
                            <div className="brand-bottom">
                                <span>Made for your next big thing.</span>
                                <span>✦</span>
                            </div>
                        </aside>
                        <main className="auth-main" id="main">
                            {children}
                            <div className="auth-footer">
                                <span>© <DateYear /> Luma. Keep growing.</span>
                                <span>HTML + CSS classroom starter</span>
                            </div>
                        </main>
                    </div>
                </>


            </body>
        </html>
    );
}
