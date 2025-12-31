import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from '../images/Tek_Flash_Fotograf_Huseyin_Usta_logo_01.png'; 

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Sayfanın en tepesine yumuşakça çıkaran fonksiyon
  const scrollToTop = (e) => {
    e.preventDefault(); // Linkin standart davranışını (#hero yazmasını) engelle
    window.scrollTo({ top: 0, behavior: 'smooth' }); // En tepeye kaydır
    setIsOpen(false); // Mobildeysek menüyü kapat
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        
        {/* LOGO (Tıklayınca tepeye çıkar) */}
        <a href="/" onClick={scrollToTop} style={styles.logoLink}>
          <img src={logo} alt="Tek Flaş Logo" style={styles.logoImage} />
        </a>

        {/* Hamburger Menü */}
        <div style={styles.hamburger} onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} color="#fff" /> : <Menu size={24} color="#fff" />}
        </div>

        {/* Linkler */}
        <ul style={{...styles.navLinks, ...(isOpen ? styles.showMenu : {})}}>
          
          {/* DÜZELTME BURADA: href="/" yapıldı ve scrollToTop fonksiyonu bağlandı */}
          <li>
            <a href="/" onClick={scrollToTop} style={styles.link}>Ana Sayfa</a>
          </li>
          
          <li><a href="#hizmetler" onClick={() => setIsOpen(false)} style={styles.link}>Hizmetler</a></li>
          <li><a href="#iletisim" onClick={() => setIsOpen(false)} style={styles.link} className="iletisim-btn">İletişim</a></li>
        </ul>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: 'rgba(15, 15, 15, 0.95)',
    backdropFilter: 'blur(10px)',
    padding: '10px 0',
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 1000,
    borderBottom: '1px solid #1f1f1f',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 20px',
  },
  logoLink: {
    display: 'flex',
    alignItems: 'center',
    cursor: 'pointer',
  },
  logoImage: {
    height: '40px',
    width: 'auto',
  },
  navLinks: {
    listStyle: 'none',
    display: 'flex',
    gap: '30px',
    margin: 0,
    padding: 0,
  },
  link: {
    textDecoration: 'none',
    color: '#fff',
    fontSize: '0.9rem',
    transition: 'color 0.3s',
    cursor: 'pointer', // Tıklanabilir el işareti
  },
  hamburger: {
    display: 'none',
    cursor: 'pointer',
  },
  showMenu: {
    display: 'flex',
    flexDirection: 'column',
    position: 'absolute',
    top: '100%',
    left: 0,
    width: '100%',
    backgroundColor: '#0f0f0f',
    padding: '20px',
    borderTop: '1px solid #1f1f1f',
    alignItems: 'center',
  }
};

export default Navbar;