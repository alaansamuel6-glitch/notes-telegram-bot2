function handle() {
    let inputs = document.querySelectorAll("input");
    let login = inputs[0].value.trim();
    let password = inputs[1].value.trim();

    if (login === "" || password === "") {
        alert("Введите логин и пароль!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || {};

    if (users[login]) {
        if (users[login] === password) {
            alert("С возвращением, " + login + "!");
            window.location.href = "index.html";
        } else {
            alert("Ошибка: этот логин уже занят, или вы ввели неверный пароль!");
        }
    } else {
        users[login] = password;
        localStorage.setItem("users", JSON.stringify(users));
        alert("Аккаунт " + login + " успешно создан!");
        window.location.href = "main.html";
    }
}

let button = document.querySelector('.btn');
button.addEventListener('click', handle);
