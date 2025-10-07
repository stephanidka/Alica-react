import React from 'react'
import styles from './Footer.module.css'
import inst from '../../assets/images/inst.jpg'
import fb from '../../assets/images/fb.jpg'

export default function Footer() {
  return (
    

  <div className={styles.footer}>
		<div className={styles.line}></div>	  
		<div className={styles.sociallinks}>
		  <div><a href="https://www.instagram.com/alicakhaet/"><img src={inst} className={styles.ig} /> Instagram </a></div>
		  <div><a href="https://www.facebook.com/alisa.khaet?ref=br_tf"><img src={fb} className={styles.fb} /> Facebook</a></div>
		</div>
      <div className={styles.halle}>
        <p>Halle, {new Date().getFullYear()} ♥</p>
      </div>
	</div>
    
  )
}