
"use client";

import { useEffect, useState } from "react";
import api from "../../lib/api";

export default function BooksPage() {
    const [books, setBooks] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get("/books")
            .then((response) => {
                setBooks(response.data.data || []);
            })
            .catch((err) => {
                console.error("Chi tiết lỗi:", err);
                console.log("Thông báo:", err.message);
                console.log("Mã lỗi:", err.code);
                console.log("HTTP Status:", err.response?.status);
                console.log("Dữ liệu lỗi:", err.response?.data);

                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Không thể lấy danh sách sách!"
                );
            })
            .finally(() => {
                setLoading(false);
            });
    }, []);

    return (
        <main style={{ padding: "30px" }}>
            <h1>Danh sách sách</h1>

            {loading && <p>Đang tải dữ liệu...</p>}

            {error && <p style={{ color: "red" }}>{error}</p>}

            {!loading && !error && books.length === 0 && (
                <p>Chưa có sách nào!</p>
            )}

            {books.map((book) => (
                <div key={book.id} style={{ marginBottom: "20px" }}>
                    <h3>{book.name}</h3>
                    <p>Mô tả: {book.description}</p>
                    <p>Giá: {book.price}</p>
                    <p>Số lượng: {book.quantity}</p>
                    <hr />
                </div>
            ))}
        </main>
    );
}
