<!DOCTYPE html>
<html lang="vi">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Bài tập Axios</title>
    @vite('resources/js/axios.js')
</head>

<body>
    <h1>BÀI TẬP AXIOS</h1>

    <hr>

    <h2>1. GET - Lấy danh sách sách</h2>
    <button id="btnGet">Lấy dữ liệu</button>
    <div id="bookList"></div>

    <hr>

    <h2>2. POST - Đăng nhập</h2>

    <form id="loginForm">
        <p>
            Email:
            <input type="email" id="email" required>
        </p>

        <p>
            Mật khẩu:
            <input type="password" id="password" required>
        </p>

        <button type="submit">Đăng nhập</button>
    </form>

    <p id="message"></p>
</body>

</html>
