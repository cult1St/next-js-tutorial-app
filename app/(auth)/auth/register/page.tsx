import Link from "next/link";

export default function RegisterPage() {
    return (
        <>
            <div className="auth-top">
                <span>Already part of Luma?</span>
                <Link href="/auth/login">Log in ↗</Link>
            </div>
            <div className="form-container" >

                <span className="section-label">LET’S GET YOU STARTED</span>
                <h2>
                    Your next chapter
                    <br />
                    starts here.
                </h2>
                <p className="subtitle">
                    A fresh start, a curious mind, and a world of possibilities.
                </p>
                {/* Deliberately omit input name attributes: the static GET demo must not put passwords in the URL. Replace with React submission handling later. */}
                <form action="#" method="get">
                    <div className="field">
                        <label htmlFor="name">Full name</label>
                        <input
                            id="name"
                            type="text"
                            placeholder="e.g. Amara Okafor"
                            autoComplete="name"
                            required={true}
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="email">Email address</label>
                        <input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            autoComplete="email"
                            required={true}
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            placeholder="Enter your password"
                            autoComplete="new-password"
                            minLength={8}
                            required={true}
                            aria-describedby="password-help"
                        />
                        <small id="password-help">Use at least 8 characters.</small>
                    </div>
                    <label className="checkbox-row">
                        <input type="checkbox" required={true} />
                        <span>
                            I understand this is a classroom demo. I'll use made-up details.
                        </span>
                    </label>
                    <button className="button primary" type="submit">
                        Create demo account
                        <span>↗</span>
                    </button>
                </form>

                <p className="form-switch">
                    Have an account? <Link href="/auth/login">Log in →</Link>
                </p>
            </div>
        </>


    );
}
