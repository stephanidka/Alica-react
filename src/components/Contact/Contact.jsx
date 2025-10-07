import React from 'react'
import styles from "./Contact.module.css";
import Subscribe from '../Subscribe/Subscribe.jsx'
import inst from '../../assets/images/inst.jpg'
import fb from '../../assets/images/fb.jpg'
import gmail from '../../assets/images/gmail.jpg'

export default function Contact() {
    return (
    <div className={styles.content}>
		<div className={styles.impessum}>
            <h3>Impressum:</h3>
            <p>Alica Khaet</p>
            <p>Willy-Lohmann-Str. 8</p>	
            <p>06114 Halle (Saale)</p>
            <p><img src={gmail} className={styles.gmail} /> alicekhaet(at)gmail.com</p>
            <p><a href="https://www.instagram.com/alicakhaet/"><img src={inst} className={styles.ig} />Instagram </a></p>
            <p><a href="https://www.facebook.com/alisa.khaet?ref=br_tf"><img src={fb} className={styles.fb} />Facebook</a></p>
	    </div>

        <Subscribe />    
	
	</div>
    )
};