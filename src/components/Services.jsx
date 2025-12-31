import React from 'react';
import { Aperture, Cpu, History } from 'lucide-react';

const Services = () => {
  const services = [
    {
      id: 1,
      icon: <Cpu size={40} color="#fca311" />,
      title: "Dijital & Aynasız Sistemler",
      description: "Canon, Nikon, Sony, Fujifilm ve Panasonic gövdelerde CMOS/CCD sensör temizliği, AF-Drive (Netleme Motoru) mikro ayarı, anakart onarımı ve shutter değişimi.",
      details: ["CMOS/CCD Sensör Temizliği", "AF Motor Kalibrasyonu", "Anakart & Soket Onarımı"]
    },
    {
      id: 2,
      icon: <Aperture size={40} color="#fca311" />,
      title: "Profesyonel Lens Laboratuvarı",
      description: "Lenslerinizdeki mantar ve toz temizliği, diyafram bıçaklarının yağdan arındırılması, helikal (helical) rayların yağlanması ve optik eksen tolerans ayarları.",
      details: ["Mantar & Toz Temizliği", "Diyafram Bıçağı Restorasyonu", "Zoom Sıkışması Giderme"]
    },
    {
      id: 3,
      icon: <History size={40} color="#fca311" />,
      title: "Analog Mekanik Restorasyon",
      description: "Zenit, Canon AE-1, Minolta ve Yashica gibi efsaneler için perde (shutter) değişimi, film sarma dişlilerinin yağlanması ve ışık sızdırmazlık süngerlerinin yenilenmesi.",
      details: ["Perde & Ayna Mekaniği", "Film Sarma Dişlileri", "Işık Sızdırmazlık Bakımı"]
    }
  ];

  return (
    <div id="hizmetler" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.heading}>
          Teknik <span style={{ color: '#fca311' }}>Uzmanlıklarımız</span>
        </h2>
        <p style={styles.subHeading}>
          Kızılay'daki atölyemizde, mikrometre hassasiyetinde ekipmanlarla cihazlarınıza fabrika standartlarında bakım yapıyoruz.
        </p>
        
        <div style={styles.grid}>
          {services.map((item) => (
            <div key={item.id} style={styles.card}>
              <div style={styles.iconBox}>{item.icon}</div>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardText}>{item.description}</p>
              
              {/* Alt detay listesi */}
              <ul style={styles.detailList}>
                {item.details.map((detail, index) => (
                  <li key={index} style={styles.detailItem}>• {detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  section: {
    padding: '10px 20px',
    backgroundColor: '#0f0f0f',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    textAlign: 'center',
  },
  heading: {
    fontSize: '2.5rem',
    marginBottom: '15px',
    color: '#fff',
    fontWeight: '700',
  },
  subHeading: {
    color: '#a0a0a0',
    marginBottom: '60px',
    maxWidth: '700px',
    marginLeft: 'auto',
    marginRight: 'auto',
    fontSize: '1.1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', // Kartları biraz genişlettik
    gap: '30px',
  },
  card: {
    backgroundColor: '#161616',
    padding: '40px 30px',
    borderRadius: '16px', // Daha modern yuvarlak köşeler
    border: '1px solid #2a2a2a',
    textAlign: 'left',
    transition: 'transform 0.3s, border-color 0.3s',
    cursor: 'default',
    display: 'flex',
    flexDirection: 'column',
    height: '100%', // Kart boylarını eşitlemek için
  },
  iconBox: {
    marginBottom: '25px',
    backgroundColor: 'rgba(252, 163, 17, 0.1)',
    width: 'fit-content',
    padding: '12px',
    borderRadius: '12px',
  },
  cardTitle: {
    fontSize: '1.5rem',
    marginBottom: '15px',
    color: '#fff',
    fontWeight: '600',
  },
  cardText: {
    color: '#b0b0b0',
    lineHeight: '1.6',
    marginBottom: '25px',
    flex: 1, // Metni yukarı itmek için
  },
  detailList: {
    borderTop: '1px solid #333',
    paddingTop: '20px',
    listStyle: 'none',
  },
  detailItem: {
    color: '#888',
    fontSize: '0.9rem',
    marginBottom: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  }
};

export default Services;