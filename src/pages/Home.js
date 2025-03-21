import React, { useState, useEffect } from 'react';
import {
  Plane as Drone,
  Battery,
  MapPin,
  BarChart2,
  PenTool as Tool,
  Shield,
  Users,
  Map,
  ChevronDown
} from 'lucide-react';
import logo from '../assets/logo.jpg';
import '../styles/Home.css';

function FeatureCard({ icon: Icon, title, description }) {
  return (
    <div className="feature-card">
      <div className="feature-header">
        <Icon className="feature-icon" />
        <h3 className="feature-title">{title}</h3>
      </div>
      <p className="feature-description">{description}</p>
    </div>
  );
}

function AnimatedStatCard({ icon: Icon, endValue, label, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentElement = document.getElementById(`stat-${label}`);
    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [label]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * endValue));
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [endValue, duration, isVisible]);

  return (
    <div id={`stat-${label}`} className="stat-card">
      <Icon className="stat-icon" />
      <div className="stat-value">{count.toLocaleString()}+</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="faq-item">
      <button className="faq-button" onClick={() => setIsOpen(!isOpen)}>
        <span className="faq-question">{question}</span>
        <ChevronDown className={`faq-icon ${isOpen ? 'open' : ''}`} />
      </button>
      {isOpen && <p className="faq-answer">{answer}</p>}
    </div>
  );
}

function ImageCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const images = [
    {
      url: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      alt: "Drone flying in the sky"
    },
    {
      url: "https://images.unsplash.com/photo-1527977966376-1c8408f9f108?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      alt: "Drone aerial view of landscape"
    },
    {
      url: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80",
      alt: "Person controlling drone"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) =>
        prevIndex === images.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="carousel">
      {images.map((image, index) => (
        <div
          key={index}
          className={`carousel-slide ${index === currentIndex ? 'active' : ''}`}
        >
          <img
            src={image.url}
            alt={image.alt}
            className="carousel-image"
          />
        </div>
      ))}
      <div className="carousel-dots">
        {images.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(index)}
          />
        ))}
      </div>
    </div>
  );
}

function NewsletterSignup() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setEmail('');
    alert('Teşekkürler! Bültenimize kaydoldunuz.');
  };

  return (
    <form onSubmit={handleSubmit} className="newsletter-form">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="E-posta adresiniz"
        className="newsletter-input"
        required
      />
      <button type="submit" className="newsletter-button">
        Kaydol
      </button>
    </form>
  );
}

function Home() {
  return (
    <div>
      <header className="header">
        <div className="header-container">
          <div className="header-logo">
            <Drone className="feature-icon" />
            <span>DroneMaster</span>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div>
              <h1 className="hero-title">
                Drone'unuzu Kontrol Altına Alın
              </h1>
              <p className="hero-text">
                Profesyonel drone yönetimi artık parmaklarınızın ucunda. Uçuşlarınızı takip edin,
                performansınızı analiz edin ve drone'unuzun bakımını kolayca yönetin.
              </p>
            </div>
            <div>
              <ImageCarousel />
            </div>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            <AnimatedStatCard icon={Users} endValue={100} label="Aktif Kullanıcı" />
            <AnimatedStatCard icon={Map} endValue={500} label="Kaydedilen Uçuş" />
            <AnimatedStatCard icon={Shield} endValue={1000} label="Güvenli Uçuş Saati" />
          </div>
        </div>
      </section>

      <section className="features">
        <div className="container">
          <h2 className="section-title">Özellikler</h2>
          <div className="features-grid">
            <FeatureCard
              icon={Drone}
              title="Cihaz Bilgileri"
              description="Drone'unuzun model numarası, seri numarası ve firmware bilgilerine anında erişin."
            />
            <FeatureCard
              icon={MapPin}
              title="Uçuş Kayıtları"
              description="Tüm uçuşlarınızı otomatik olarak kaydedin ve harita üzerinde görüntüleyin."
            />
            <FeatureCard
              icon={BarChart2}
              title="Uçuş Analizi"
              description="Detaylı uçuş verilerinizi analiz ederek performansınızı artırın."
            />
            <FeatureCard
              icon={Battery}
              title="Pil Yönetimi"
              description="Pil durumunuzu gerçek zamanlı takip edin ve ömrünü optimize edin."
            />
            <FeatureCard
              icon={Tool}
              title="Bakım Takibi"
              description="Drone'unuzun bakım zamanlarını takip edin ve hatırlatıcılar alın."
            />
            <FeatureCard
              icon={Shield}
              title="Güvenlik Özellikleri"
              description="Uçuş güvenliği için gerekli uyarıları ve önerileri alın."
            />
          </div>
        </div>
      </section>
      <section className="faq-section">
  <div className="container">
    <h2 className="section-title">Sıkça Sorulan Sorular</h2>
    <div className="faq-list">
      <FAQItem
        question="Soru 1?"
        answer="Cevap 1"
      />
      <FAQItem
        question="Soru2"
        answer="Cevap 2"
      />
      <FAQItem
               question="Soru3"
        answer="Cevap 3"
      />
    </div>
  </div>
</section>

      <section className="newsletter">
        <div className="container">
          <h2 className="newsletter-title">
            Drone Dünyasından Haberdar Olun
          </h2>
          <p className="newsletter-text">
            Aylık bültenimize katılın, drone teknolojisindeki son gelişmeler, ipuçları ve özel tekliflerden ilk siz haberdar olun.
          </p>
          <NewsletterSignup />
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">
                <Drone className="feature-icon" />
                <span>DroneMaster</span>
              </div>
              <p>Profesyonel drone yönetimi için en gelişmiş çözüm.</p>
            </div>
            <div>
              <h3 className="footer-heading">İletişim</h3>
              <p>info@dronemaster.com</p>
              <p>+90 (555) 123 45 67</p>
            </div>
            <div>
              <h3 className="footer-heading">Yasal</h3>
              <ul className="footer-links">
                <li>
                  <a href="#" className="footer-link">
                    Gizlilik Politikası
                  </a>
                </li>
                <li>
                  <a href="#" className="footer-link">
                    Kullanım Şartları
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2025 DroneMaster. Tüm hakları saklıdır.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;