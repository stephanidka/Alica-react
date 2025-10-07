import React from 'react'
import styles from "./Menu.module.css";
import { Link } from 'react-router-dom'

export default function Menu() {
    return (
        <div className={styles.navigation}>
			<ul className={styles.menu}>
				<li><Link to="/Contact">animation</Link></li>
				<	li><Link to="#">works</Link>
						<ul className={styles.submenu}>
							<li><Link to="/Contact">contact</Link></li>
							<li><Link to="/Contact">contact</Link></li>
							<li><Link to="/Contact">contact</Link></li>
						</ul>
					</li>
					<li><Link to="/Contact">events</Link></li>
					<li><Link to="/Contact">about</Link></li>
					<li><Link to="/Contact">contact</Link></li>
		</ul>
	</div>
    )
}