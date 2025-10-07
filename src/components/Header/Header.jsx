import { useState } from 'react'
import React from 'react'
import styles from './Header.module.css'
import logo from '../../assets/images/logo.png'
import Menu from '../Menu/Menu.jsx'

export default function Header() {
  return (
<header className={styles.header}>
    <div>
        <img src={logo} className={styles.logo} alt="alica khaet" id="logo"/>
    </div>
    <Menu />

</header>
  )
}
