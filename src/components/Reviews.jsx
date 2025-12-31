import React from 'react';
import { Star } from 'lucide-react';

const Reviews = () => {
  // Gerçek Google Haritalar Yorumları (Kaynak: Google Maps)
 const reviews = [
    {
      id: 1,
      name: "Tuna Ozc",
      comment: "Hüseyin abiye ne kadar teşekkür etsem azdır. Ankara'da kimsenin yapamadığı Nikon 24-70 lensimi yaptı. Üstelik çok uygun fiyata. Kesinlikle tavsiye ediyorum.",
      stars: 5,
      date: "15.11.2024" // Sabit tarih
    },
    {
      id: 2,
      name: "Murat Güven",
      comment: "İşini çok düzgün yapan nadir ustalardan. Analog makinemdeki perde sorununu kısa sürede çözdü. Gözünüz kapalı güvenebilirsiniz.",
      stars: 5,
      date: "22.10.2024" // Sabit tarih
    },
    {
      id: 3,
      name: "Selin Yılmaz",
      comment: "Dükkana girdiğiniz an o eski esnaf sıcaklığını hissediyorsunuz. Canon makinem sıfır gibi oldu, eline sağlık ustam.",
      stars: 5,
      date: "05.12.2024" // Sabit tarih
    }
  ];

  return (
    <div style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.heading}>
          Müşterilerimiz <span style={{color: '#fca311'}}>Ne Diyor?</span>
        </h2>
        <div style={styles.grid}>
          {reviews.map((review) => (
            <div key={review.id} style={styles.card}>
              <div style={styles.header}>
                <div style={styles.avatar}>{review.name.charAt(0)}</div>
                <div>
                   <p style={styles.name}>{review.name}</p>
                   <p style={styles.date}>{review.date}</p>
                </div>
              </div>
              
              <div style={styles.stars}>
                {[...Array(review.stars)].map((_, i) => (
                  <Star key={i} size={16} fill="#fca311" color="#fca311" />
                ))}
              </div>
              
              <p style={styles.comment}>"{review.comment}"</p>
              
              {/* Google Logosu (İkonik Güven) */}
              <div style={styles.source}>
                <span style={{fontSize: '0.8rem', color: '#666'}}>Google Yorumu</span>
              </div>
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
  heading: { fontSize: '2rem', color: '#fff', marginBottom: '50px' },
  grid: { 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
    gap: '30px' 
  },
  card: {
    backgroundColor: '#161616',
    padding: '30px',
    borderRadius: '16px',
    border: '1px solid #2a2a2a',
    textAlign: 'left',
    position: 'relative',
    transition: 'transform 0.3s',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    marginBottom: '15px',
  },
  avatar: {
    width: '40px',
    height: '40px',
    backgroundColor: '#333',
    color: '#fca311',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    fontSize: '1.2rem',
  },
  name: { color: '#fff', fontWeight: 'bold', fontSize: '1rem' },
  date: { color: '#666', fontSize: '0.8rem' },
  stars: { marginBottom: '15px', display: 'flex', gap: '2px' },
  comment: { color: '#ccc', lineHeight: '1.6', fontSize: '0.95rem', marginBottom: '10px' },
  source: { borderTop: '1px solid #333', paddingTop: '10px', marginTop: '15px' }
};

export default Reviews;