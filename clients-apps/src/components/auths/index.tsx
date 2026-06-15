"use client";

import { FormEvent, useState } from "react";

type SignInForm = {
    email: string;
    password: string;
};

export default function SignIn() {
    const [form, setForm] = useState<SignInForm>({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState<boolean>(false);

    // Handle perubahan input
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    // Handle submit form
    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            console.log("Login with:", form);

            // TODO: Integrasi API login
            // await loginUser(form);
        } catch (error) {
            console.error("Login error:", error);
        } finally {
            setLoading(false);
        }
    };

    // Login dengan Google
    const handleGoogleLogin = () => {
        console.log("Login with Google");
        // TODO: Integrasi OAuth Google
    };

    // Login dengan Face ID
    const handleFaceIDLogin = () => {
        console.log("Login with Face ID");
        // TODO: Integrasi biometric auth (WebAuthn)
    };

    return (
        <div>
            <h1>Sign In</h1>

            <form onSubmit={handleSubmit}>
                {/* Email */}
                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Password */}
                <div>
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Submit */}
                <button type="submit" disabled={loading}>
                    {loading ? "Loading..." : "Sign In"}
                </button>
            </form>

            <hr />

            {/* Login Alternatif */}
            <div>
                <button onClick={handleGoogleLogin}>Sign in with Google</button>
                <button onClick={handleFaceIDLogin}>Sign in with Face ID</button>
            </div>
        </div>
    );
}