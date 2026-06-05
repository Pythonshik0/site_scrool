/**
 * Footer — подробный подвал на акцентном фоне.
 */
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <div className="footer-logo display">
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
            <a href="#architecture">Архитектура</a>
            <a href="#interior">Интерьеры</a>
            <a href="#apply">Заявка</a>
          </div>
          <div className="footer-col">
            <span className="footer-col-title">Покупателю</span>
            <a href="#">Планировки</a>
            <a href="#">Ипотека</a>
            <a href="#">Ход строительства</a>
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

      <div className="footer-bottom">
        <span>© 2026 МАКСИМУС. Все права защищены.</span>
        <div className="footer-legal">
          <a href="#">Политика конфиденциальности</a>
          <a href="#">Проектная декларация</a>
        </div>
      </div>
    </footer>
  );
}
