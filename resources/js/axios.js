
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api";

document.getElementById("btnGet").addEventListener("click", async function () {
    try {
        const response = await axios.get(`${API_URL}/books`);

        const books = response.data.data;

        let html = "";

        books.forEach((book) => {
            html += `
                <div>
                    <h3>${book.name}</h3>
                    <p>Mô tả: ${book.description}</p>
                    <p>Giá: ${book.price}</p>
                    <p>Số lượng: ${book.quantity}</p>
                    <hr>
                </div>
            `;
        });

        document.getElementById("bookList").innerHTML = html;

    } catch (error) {
        console.log(error);
        alert("Lỗi khi lấy dữ liệu sách!");
    }
});

document.getElementById("loginForm").addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const response = await axios.post(`${API_URL}/login`, {
            email: email,
            password: password
        });

        console.log(response.data);

        document.getElementById("message").innerText =
            response.data.message;

    } catch (error) {
        console.log(error.response?.data);

        document.getElementById("message").innerText =
            error.response?.data?.message || "Đăng nhập thất bại!";
    }
});

