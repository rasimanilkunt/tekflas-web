import React from 'react';
import { ArrowRight, CheckCircle, ChevronDown, MessageCircle } from 'lucide-react'; // MessageCircle eklendi
import ustaFoto from '../images/tek flash fotograf 01.jpg'; // Senin fotoğrafın

const Hero = () => {
  return (
    <div className="hero-section" style={styles.heroSection}>
      <div className="hero-container" style={styles.container}>

        {/* Sol Taraf: Metinler */}
        <div className="hero-text-wrapper" style={styles.content}>
          <div style={styles.badge}>
            <CheckCircle size={16} color="#fca311" />
            <span>Ankara Kızılay'da Güvenilir Hizmet</span>
          </div>

          <h1 className="hero-title" style={styles.title}>
            Fotoğraf Ekipmanlarınız <br />
            <span style={{ color: '#fca311' }}>Emin Ellerde.</span>
          </h1>

          <p className="hero-desc" style={styles.description}>
            Canon, Nikon, Sony ve Analog makineleriniz için profesyonel bakım,
            onarım ve lens temizliği hizmeti.
          </p>

          <div className="hero-btn-group" style={styles.buttonGroup}>
            {/* WHATSAPP BUTONU (Link haline getirildi) */}
            <a 
              href="https://wa.me/905464467697?text=Merhaba,%20fiyat%20bilgisi%20almak%20istiyorum." 
              target="_blank" 
              rel="noreferrer"
              style={styles.primaryButton}
            >
              Hemen Fiyat Al <MessageCircle size={18} /> {/* İkon değişti */}
            </a>
          </div>
        </div>

        {/* Sağ Taraf: Görsel */}
        <div className="hero-image-box" style={styles.imageContainer}>
          <img
            src={ustaFoto}
            alt="Kamera Tamiri"
            style={styles.heroImage}
          />
        </div>

      </div>

      {/* Aşağı Kaydır Butonu */}
      <a href="#hizmetler" className="scroll-down-btn" style={styles.scrollButton}>
        <span style={styles.scrollText}>HİZMETLERİ İNCELE</span>
        <div style={styles.iconCircle}>
          <ChevronDown size={24} color="#000" />
        </div>
      </a>

    </div>
  );
};

const styles = {
  heroSection: {
    width: '100%',
    minHeight: '100vh', 
    display: 'flex',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #1a1a1a 0%, #0f0f0f 100%)',
    color: '#fff',
    position: 'relative',
    paddingTop: '80px', 
    paddingBottom: '80px',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
  },
  content: { flex: 1, paddingRight: '20px', zIndex: 2 },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: 'rgba(252, 163, 17, 0.1)',
    color: '#fca311',
    padding: '8px 16px',
    borderRadius: '20px',
    fontSize: '0.9rem',
    marginBottom: '20px',
    fontWeight: '500',
  },
  title: { fontSize: '3.5rem', fontWeight: '800', lineHeight: '1.2', marginBottom: '20px' },
  description: { fontSize: '1.1rem', color: '#a0a0a0', marginBottom: '30px', maxWidth: '500px' },
  buttonGroup: { display: 'flex', gap: '15px' },
  
  // Buton artık 'a' etiketi olduğu için textDecoration ekledik
  primaryButton: {
    display: 'inline-flex', alignItems: 'center', gap: '10px',
    backgroundColor: '#fca311', color: '#000', border: 'none',
    padding: '14px 30px', fontSize: '1rem', fontWeight: 'bold',
    borderRadius: '5px', cursor: 'pointer', textDecoration: 'none'
  },
  imageContainer: { flex: 1, display: 'flex', justifyContent: 'center', zIndex: 1 },
  
  // GÖRSEL DÜZENLEMESİ (Masaüstü Taşmayı Önlemek İçin)
  heroImage: {
    width: '100%',
    maxWidth: '500px',
    maxHeight: '550px', // ÇOK ÖNEMLİ: Resmin aşırı uzamasını engeller
    height: 'auto',
    objectFit: 'cover',
    borderRadius: '20px',
    boxShadow: '0 0 30px rgba(252, 163, 17, 0.3)',
    border: '2px solid #333'
  },
  
  scrollButton: {
    position: 'absolute',
    bottom: '40px', // Biraz daha aşağı aldım
    left: 0,
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    flexDirection: 'column',
    alignItems: 'center',
    textDecoration: 'none',
    gap: '10px',
    zIndex: 10,
    cursor: 'pointer',
    
    // MASAÜSTÜ İÇİN SOLA KAYDIRMA
    transform: 'translateX(-30px)', 
  },
  scrollText: {
    fontSize: '0.9rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    color: '#fca311',
    textShadow: '0 2px 10px rgba(0,0,0,0.5)',
  },
  iconCircle: {
    width: '40px', height: '40px', backgroundColor: '#fca311',
    borderRadius: '50%', display: 'flex', alignItems: 'center',
    justifyContent: 'center', boxShadow: '0 0 15px rgba(252, 163, 17, 0.4)',
  }
};

export default Hero;