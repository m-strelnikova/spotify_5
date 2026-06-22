import styles from './styles.module.css';
import spotify_logo from '../../assets/icons/header_spotify_logo.svg';

function Header () {
    return (
        <div className={styles.header}>
            <a href="#">
                <img src={spotify_logo} alt="Spotify logo" />
            </a>
        </div>
    )
}
export default Header; 