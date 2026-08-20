import { Link } from "react-router-dom"
import { ROUTES } from "../../routes/routes"
import styles from './header.module.css'

export const Header = () => {
    return (
        <div>
            <header className={styles.header}>
                <div className="container">
                    <div className={styles.headerBlock}>
                        <Link to={ROUTES.HOME}>
                            <h1 className={styles.logo}>HomePage</h1>
                        </Link>
                        <ul className={styles.navs}>
                            <li>
                                <Link to={ROUTES.CART}>
                                    <h3>Cart</h3>
                                </Link>
                            </li>
                            <li>
                                <Link to={ROUTES.PRODUCTS}>
                                    <h3>Products</h3>
                                </Link>
                            </li>
                            <li>
                                <Link to={ROUTES.CONTACTS}>
                                    <h3>Contacts</h3>
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
            </header>
        </div>
    )
}