import React from 'react'
import styles from "./Home.module.css";
import feferle from '../../assets/images/feferle.png'

export default function Home() {
    return (
        <div className={styles.content}>
            <div className={styles.title}>
                    <h3>Feferle</h3>
                <p>
                    2024
                <br />
                    Animated short film</p>
		    </div>
        <div className={styles.poster}>
			<a href="https://vimeo.com/900619722"><img src={feferle} alt="feferle poster" className={styles.feferle} /></a>
		</div>

        <div className={styles.description}>
			<p>
                Feferle, a whimsical and childlike being, wakes one fateful day with the unsettling knowledge that something terrible has happened. Her world shatters due to the sudden loss of her father, propelling her into a poignant exploration of her family’s history. Tasked with sorting through the old cluttered apartment, Feferle contemplates whether she can approach the history of her Jewish family through the material remains and raw facts.
            </p>
<p>
	Written and directed by Alica Khaet
	<br />
	Animated and designed by Alica Khaet
	<br />
	Sound by Robert Mai
	<br />
	Music by Hannes Lingens
	<br />
	Layout-design assistance: Natalia Shumskaya, Tara Guardiguata, Stepanida Vakhotina, Björn Bock
	<br />
	Voices by Robert Mai, Evelina Zadorna
	<br />
	Voice over by Alica Khaet, recorded by Conny Wolter
	<br />
	Photographs by Michael Bolotov
	<br />
	Supervision by Murat Haschu

</p>
funded by:

Kunststiftung Sachsen-Anhalt

Stiftung Zurückgeben
		</div>	

        </div>
    )} 	