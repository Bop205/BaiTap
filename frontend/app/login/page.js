"use client";

import { useState } from "react";
import api from "../../lib/api";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setMessage("");
        setLoading(true);

        try {
            const response = await api.post("/login", {
                email,
                password,
            });

            setMessage(response.data.message || "Đăng nhập thành công!");
        } catch (error) {
            setMessage(error.response?.data?.message || "Đăng nhập thất bại!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <main style={{ padding: "30px", maxWidth: "400px" }}>
            <h1>Đăng nhập</h1>

            <form onSubmit={handleLogin}>
                <div style={{ marginBottom: "15px" }}>
                    <label>Email</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: "100%", padding: "10px" }}
                    />
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Mật khẩu</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: "100%", padding: "10px" }}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    style={{ padding: "10px 20px", cursor: "pointer" }}
                >
                    {loading ? "Đang đăng nhập..." : "Đăng nhập"}
                </button>
            </form>

            {message && <p style={{ marginTop: "20px" }}>{message}</p>}
        </main>
    );
}
