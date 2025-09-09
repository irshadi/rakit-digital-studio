import { Logo } from 'components/logo/logo';
import styles from './NavigationBar.module.css';

export const NavigationBar = () => {
  return (
    <nav className={styles.navbar}>
      <Logo />
      <div>
        <a href="#home">Home</a>
        <a href="#about">About</a>
      </div>
    </nav>
  );
};
