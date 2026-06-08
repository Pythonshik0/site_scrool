import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import FooterMap from "./FooterMap";

const EASE = [0.65, 0, 0.35, 1];
const VIEWPORT = { once: true, amount: 0.12 };

/**
 * Footer — зелёная «шторка снизу» (Curtain Reveal) при скролле.
 */
export default function Footer() {
  return (
    <div className="footer-stage">
      <motion.footer
        id="contact"
        className="footer"
        initial={{ y: 56, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <motion.div
          className="footer-inner"
          initial={{ y: 28, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
        >
          <div className="footer-top">
            <div>
              <div className="footer-logo">
                <img className="footer-logo-mark" src="/logo/logo-maximus.png" alt="" />
                МАКСИМУС
              </div>
              <p className="footer-tagline">
                Жилой комплекс премиум-класса. Архитектура, продуманная для жизни.
              </p>
            </div>

            <div className="footer-cols">
              <div className="footer-col">
                <span className="footer-col-title">Проект</span>
                <a href="#about">О проекте</a>
                <a href="#about">Архитектура</a>
                <a href="#residences">Резиденции</a>
                <a href="#apply">Заявка</a>
              </div>
              <div className="footer-col">
                <span className="footer-col-title">Покупателю</span>
                <a href="#">Планировки</a>
                <a href="#">Ипотека</a>
                <Link to="/construction">Ход строительства</Link>
                <a href="#">Документы</a>
              </div>
              <div className="footer-col">
                <span className="footer-col-title">Контакты</span>
                <a href="tel:+74950000000">+7 495 000 00 00</a>
                <a href="mailto:sales@maximus.ru">sales@maximus.ru</a>
                <span className="footer-static">Москва, Пресненская наб., 1</span>
                <span className="footer-static">Ежедневно 10:00–21:00</span>
              </div>
              <div className="footer-col">
                <span className="footer-col-title">Мы в сети</span>
                <a href="#">Telegram</a>
                <a href="#">VK</a>
                <a href="#">YouTube</a>
              </div>
            </div>
          </div>

          <FooterMap />

          <div className="footer-bottom">
            <span className="footer-copy">© 2026 МАКСИМУС. Все права защищены.</span>
            <div className="footer-legal">
              <a href="#">Политика конфиденциальности</a>
              <a href="#">Проектная декларация</a>
            </div>
          </div>
        </motion.div>
      </motion.footer>
    </div>
  );
}
