"use client";
import Link from "next/link";
import { useState } from "react";
import Swal from "sweetalert2";
import { useAuth } from "@/app/auth-context";
import { LoginResponse } from "@/app/auth";

type FormData = {
    email: string;
    password: string;
};

export default function LoginPage() {
    const { login } = useAuth();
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

    const sweetAlert = (
        success: boolean,
        message: string
    ) => {
        return Swal.fire({
            icon: success ? "success" : "error",
            title: success ? "Success" : "Error",
            text: message,
        });
    }

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        setLoading(true);
        event.preventDefault();
        //validate details
        if(formData.email == "" || formData.password == ""){
            sweetAlert(false, "Please fill in all fields");
            setLoading(false);
            return;
        }

        console.log(formData);

        try{
            const response = await fetch("https://unstockinged-unarduous-reece.ngrok-free.dev/api/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            if(!response.ok){
                const errorData = await response.json();
                throw new Error("Failed to login user: " + errorData.detail);
                return;
            }
            console.log("logged in");
            const data: LoginResponse = await response.json();
            console.log(data);
            //login
            login({
                id: data.user.id,
                name: data.user.name,
                email: data.user.email,
                token: data.access_token
            });
            //redirect to dashboard
            window.location.href = "/user/dashboard";
        }catch(error){
            sweetAlert(false, error instanceof Error ? error.message : "An error occurred");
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
                            {/* <button
                                type="button"
                                className="toggle-password"
                                onClick={togglePasswordVisibility}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button> */}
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
