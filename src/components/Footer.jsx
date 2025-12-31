import React from 'react';
// Camera ikonunu buradan da sildik
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react'; 

// --- LOGO RESMİNİ BURAYA DA İMPORT ET ---
// Dosya isminin Navbar'daki ile aynı olduğundan emin ol
import logo from '../images/Tek_Flash_Fotograf_Huseyin_Usta_logo_01.png'; 

const Footer = () => {
  return (
    <footer id="iletisim" style={styles.footer}>
      <div style={styles.container}>
        
        {/* Üst Kısım: 3 Kolonlu Yapı */}
        <div style={styles.grid}>
          
          {/* Kolon 1: Marka & Hakkında */}
          <div style={styles.col}>
            
            {/* --- LOGO KISMI DEĞİŞTİ --- */}
            <div style={styles.brand}>
               {/* Eski ikon ve yazı yerine resim geldi */}
               <img src={logo} alt="Tek Flaş Logo" style={styles.footerLogoImage} />
            </div>

            <p style={styles.text}>
              Hüseyin Usta güvencesiyle analog ve dijital fotoğraf makineleriniz için Ankara'nın en kapsamlı bakım ve onarım merkezi.
            </p>
          </div>

          {/* Kolon 2: İletişim Bilgileri (Aynı kalıyor) */}
          <div style={styles.col}>
            <h3 style={styles.heading}>İletişim</h3>
            
            {/* Adres */}
            <a href="http://googleusercontent.com/maps.google.com/?q=39.91984763671388,32.85301346136871" target="_blank" rel="noreferrer" style={styles.contactLink}>
              <MapPin size={20} color="#fca311" style={{minWidth: '20px'}} />
              <span>Kızılay, Menekşe-1 Sk. Balkanoğlu İşhanı No:7/50</span>
            </a>

            {/* Telefon */}
            <a href="tel:+905464467697" style={styles.contactLink}>
              <Phone size={20} color="#fca311" />
              <span>+90 546 446 76 97</span>
            </a>

            {/* Instagram */}
            <a href="https://www.instagram.com/tekflashuseyinusta" target="_blank" rel="noreferrer" style={styles.contactLink}>
              <Instagram size={20} color="#fca311" />
              <span>Instagram</span>
            </a>

            {/* Facebook */}
            <a href="https://www.facebook.com/profile.php?id=61582021214891" target="_blank" rel="noreferrer" style={styles.contactLink}>
              <Facebook size={20} color="#fca311" />
              <span>Facebook</span>
            </a>

            {/* Mail */}
            <a href="mailto:tekflashuseyinusta@gmail.com" style={styles.contactLink}>
              <Mail size={20} color="#fca311" />
              <span>tekflashuseyinusta@gmail.com</span>
            </a>
          </div>

          {/* Kolon 3: Harita (Aynı kalıyor) */}
          <div style={styles.col}>
            <h3 style={styles.heading}>Konum</h3>
            <div style={styles.mapContainer}>
              <iframe 
                title="Tek Flaş Konum"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3059.8364376484487!2d32.84982697561786!3d39.92267637152332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14d34effedd14cf7%3A0x603998dd61d40966!2sTek%20Fla%C5%9F%20H%C3%BCseyin%20Usta!5e0!3m2!1str!2str!4v1767193347576!5m2!1str!2str"
                width="100%" 
                height="200" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
          </div>

        </div>

        {/* Alt Kısım */}
        <div style={styles.bottomBar}>
          <p>© 2025 Tek Flaş Fotoğrafçılık. Tüm hakları saklıdır.</p>
        </div>

      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#0a0a0a',
    borderTop: '1px solid #1f1f1f',
    padding: '60px 0 20px 0',
    color: '#a0a0a0',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  grid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '40px',
    justifyContent: 'space-between',
    marginBottom: '50px',
  },
  col: {
    flex: '1',
    minWidth: '300px',
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    marginBottom: '10px',
    // color ve fontSize'ı sildik çünkü artık resim var
  },
  // --- YENİ EKLENEN STİL: FOOTER LOGO BOYUTU ---
  footerLogoImage: {
    height: '60px', // Footer'da logo bir tık daha büyük olabilir
    width: 'auto',
  },
  // logoText stilini sildik
  heading: {
    color: '#fff',
    fontSize: '1.2rem',
    fontWeight: '600',
    marginBottom: '10px',
  },
  text: {
    lineHeight: '1.6',
    fontSize: '0.95rem',
  },
  contactLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    color: '#a0a0a0',
    textDecoration: 'none',
    transition: 'color 0.3s',
    cursor: 'pointer',
    fontSize: '0.95rem'
  },
  mapContainer: {
    borderRadius: '10px',
    overflow: 'hidden',
    border: '1px solid #333',
    height: '200px'
  },
  bottomBar: {
    borderTop: '1px solid #1f1f1f',
    paddingTop: '20px',
    textAlign: 'center',
    fontSize: '0.85rem',
  }
};

export default Footer;