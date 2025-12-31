import React from 'react';

// İSİMLERİ DÜZELTTİK: Bitişik ve basit isimler verdik
import foto1 from '../images/tek flash fotograf 01.jpg'; 
import foto2 from '../images/tek flash fotograf 02.jpg';
import foto3 from '../images/tek flash fotograf 03.jpg';
import foto4 from '../images/tek flash fotograf 04.jpg';

const Gallery = () => {
  const images = [
    foto1,
    foto2,
    foto3,
    foto4
  ];

  return (
    <div style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.heading}>Atölyeden <span style={{color: '#fca311'}}>Kareler</span></h2>
        <div style={styles.grid}>
          {images.map((img, index) => (
            <div key={index} style={styles.imageWrapper}>
              <img src={img} alt={`Referans İş ${index + 1}`} style={styles.img} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  section: { padding: '60px 20px', backgroundColor: '#0f0f0f' },
  container: { maxWidth: '1200px', margin: '0 auto', textAlign: 'center' },
  heading: { fontSize: '2rem', color: '#fff', marginBottom: '40px' },
  grid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
    gap: '20px' 
  },
  imageWrapper: {
    height: '250px',
    overflow: 'hidden',
    borderRadius: '10px',
    border: '1px solid #333'
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s',
    cursor: 'pointer',
  }
};

export default Gallery;