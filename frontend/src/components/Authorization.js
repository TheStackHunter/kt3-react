import React, { useState } from "react";

function Auth() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Заполните все поля!");
      return;
    }

    const data = { email, password };
    try {
      const response = await fetch("http://localhost:5000/api/user/authorization", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Ошибка при авторизации");
      }

      localStorage.setItem("token", result.token);
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="auth_box">
      <div>
        <label>Введите почту</label>
        <input type="email" placeholder="Почта" onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label>Введите пароль</label>
        <input type="password" placeholder="Пароль" onChange={(e) => setPassword(e.target.value)} />
      </div>
      <button onClick={handleLogin}>Войти</button>
    </div>
  );
}

export default Auth;