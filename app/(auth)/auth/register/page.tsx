"use client";


import { RegisterResponse } from "@/app/auth";
import { useAuth } from "@/app/auth-context";
import Link from "next/link";
import { useState } from "react";
import Swal from "sweetalert2";



type RegisterForm = {
    name: string;
    email: string;
    password: string;
}

type ResponseError = {
    detail: string;
}

export default function RegisterPage() {
    const { login } = useAuth();
    const [formData, setFormData] = useState<RegisterForm>({
        name: "",
        email: "",
        password: ""
    });
    const [loading, setLoading] = useState(false);


    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prevData) => ({
            ...prevData,
            [name]: value,
        }));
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
        event.preventDefault();
        // Handle form submission logic here

        console.log("submitted form data:", formData);

        setLoading(true);

        //handle form validation
        if(formData.name == "" || formData.email == "" || formData.password == ""){
            sweetAlert(false, "Please fill in all fields");
            setLoading(false);
            return;
        }


        try {

            const response = await fetch("https://unstockinged-unarduous-reece.ngrok-free.dev/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            if (!response.ok) {
                const errorData = await response.json();
                throw new Error("Failed to register user: " + errorData.detail);
            }
            sweetAlert(true, "User registered successfully");

            setFormData({
                name: "",
                email: "",
                password: ""
            });
            const data: RegisterResponse = await response.json();
            login({
                id: data.user.id,
                name: data.user.name,
                email: data.user.email,
                token: data.access_token
            });
            window.location.href = "/user/dashboard";
        }catch (error) {
            console.error(error);
            sweetAlert(false, error instanceof Error ? error.message : "An error occurred");
        } finally {
            setLoading(false); 
        }
    };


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
                <form action="#" method="get" onSubmit={handleSubmit}>
                    <div className="field">
                        <label htmlFor="name">Full name</label>
                        <input
                            id="name"
                            type="text"
                            name="name"
                            placeholder="e.g. Amara Okafor"
                            autoComplete="name"
                            required={true}
                            value={formData.name}
                            onChange={handleInputChange}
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
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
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
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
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
                    <button className="button primary" type="submit" disabled={loading}>
                        {loading ? "Creating account..." : "Create account"}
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
