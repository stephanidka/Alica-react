import React, { useState } from "react";
// import React from 'react'
import styles from "./Subscribe.module.css";

export default function Subscribe() {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // блокируем перезагрузку страницы
    console.log("Email:", email);
    console.log("Name:", name);
    alert(`Спасибо, ${name}! Мы добавили ${email} в рассылку ❤️`);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <label htmlFor="email">
        Join my mail list and get latest news about art exhibitions!
      </label>
      <br />
      <input
        type="email"
        id="email"
        name="email"
        placeholder="enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <br />
      <input
        type="text"
        id="text_name"
        name="name"
        placeholder="your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <br />
      <button type="submit">subscribe</button>
    </form>
  );
}
