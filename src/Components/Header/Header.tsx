import styles from './Header.module.css';
import { Link, useLocation } from 'react-router-dom';
import { Autorisation } from '../Autorisation/Authorise/Autorisation';
import { useMemo, useState, useEffect } from 'react';
import { useAppSelector } from '../../redux/type';
import BasketIcon from './BasketIcon';

export default function Header() {
  const { user, isAdmin } = useAppSelector((s) => s.auth);
  const { isLoadingApp } = useAppSelector((s) => s.loading);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const memoNavigation = useMemo(() => {
    if (!!user && !isLoadingApp) {
      return (
        <>
          <Link to={"/products/" + user.uid} className={location.pathname === "/products/" + user.uid ? styles.activeLink : ''}>My Products</Link>
          <Link to="/add" className={location.pathname === "/add" ? styles.activeLink : ''}>Add product</Link>
          <Link to="/setting" className={location.pathname === "/setting" ? styles.activeLink : ''}>Setting</Link>
          <Link to="/history" className={location.pathname === "/history" ? styles.activeLink : ''}>History</Link>
        </>
      );
    }
    return null;
  }, [user, isLoadingApp, location.pathname]);

  return (
    <header className={styles.header}>
      <nav className={styles.navContainer}>
        {!isAdmin && !!user && !isLoadingApp && (
          <div
            className={`${styles.burgerMenu} ${isMenuOpen ? styles.burgerOpen : ''}`}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            role="button"
            tabIndex={0}
          >
            <div className={styles.line}></div>
            <div className={styles.line}></div>
            <div className={styles.line}></div>
          </div>
        )}

        <div className={styles.mainNav}>
          {!isLoadingApp && !isAdmin ? memoNavigation : null}
        </div>

        <div className={styles.userActions}>
          <Autorisation />
          {!isAdmin && !isLoadingApp ? <BasketIcon /> : null}
        </div>
      </nav>

      {!isAdmin && !!user && !isLoadingApp && isMenuOpen && (
        <div className={styles.mobileDrawerOverlay} onClick={() => setIsMenuOpen(false)}>
          <div className={styles.mobileMenuDrawer} onClick={(e) => e.stopPropagation()}>
            <div className={styles.mobileNavLinks}>
              {memoNavigation}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
