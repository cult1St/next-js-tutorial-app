"use client";
import Link from "next/link";
import { useState } from "react";

type FormData = {
    email: string;
    password: string;
};

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
    const [formData, setFormData] = useState<FormData>({
        email: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword);
    }

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        setLoading(true);
        event.preventDefault();
        //validate details
        if(formData.email == "" || formData.password == ""){
            alert("Invalid Credentials");
            setLoading(false);
            return;
        }

        console.log(formData);

        try{
            const response = await fetch("http://127.0.0.1:8100/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            if(!response.ok){
                setError("Invalid Credentials");
                return;
            }
            console.log("logged in");
            const data = await response.json();
            console.log(data);
            //set token

            sessionStorage.setItem("authToken", data.token);
            //redirect to dashboard
          //  window.location.href = "/user/dashboard";
        }catch(error){
            console.error(error);
        }finally{
            setLoading(false);
        }
    }

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
    }
    
    return (

        <>
            <div className="auth-top">
                <span>New around here?</span>
                <Link href="/auth/register">Create an account ↗</Link>
            </div>
            <div className="form-container" >
               
                <div className="form-container">
                    <span className="section-label">YOUR LEARNING SPACE AWAITS</span>
                    <h2>Welcome back.</h2>
                    <p className="subtitle">
                        Good to see you again. Ready to pick up where you left off?
                    </p>
                    {/* Deliberately omit input name attributes: the static GET demo must not put passwords in the URL. Replace with React submission handling later. */}
                    <form  method="get" onSubmit={handleSubmit}>
                        <div className="field">
                            <label htmlFor="email">Email address</label>
                            <input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                autoComplete="email"
                                required={true}
                                name="email"
                                value={formData.email}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div className="field">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                autoComplete="current-password"
                                minLength={8}
                                required={true}
                                aria-describedby="password-help"
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                            />
                            <button
                                type="button"
                                className="toggle-password"
                                onClick={togglePasswordVisibility}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                            <small id="password-help">Use at least 8 characters.</small>
                        </div>
                        <p className="form-hint">
                            Use made-up details to explore the sample dashboard.
                        </p>
                        {error && <p className="error-message" style={{color: "red"}}>{error}</p>}
                        {loading && <p>Loading...</p>}
                        <button className="button primary" type="submit">
                            Log in <span>↗</span>
                        </button>
                    </form>
                    <div className="demo-notice">
                        <span>ⓘ</span>
                        <p>
                            For learning purposes only. These pages do not create accounts or verify
                            passwords.
                        </p>
                    </div>
                    <p className="form-switch">
                        No account yet? <a href="register.html">Join Luma →</a>
                    </p>
                </div>
            </div>
        </>


    );
}
