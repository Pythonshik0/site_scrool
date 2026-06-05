/**
 * Editorial — редакционная секция на бумажном фоне:
 * крупный заголовок, лид, большая иллюстрация и пара кадров с подписями.
 */
export default function Editorial() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <p className="kicker">О проекте</p>
        <h2 className="display">
          Архитектура, в которой хочется <span className="it">жить</span>
        </h2>
        <p className="lede">
          МАКСИМУС — это спокойная геометрия, благородные материалы и свет,
          продуманный до мелочей. Дом, который остаётся современным десятилетиями.
        </p>

        <figure className="figure">
          <div className="ph">
            <span>photo — facade.jpg</span>
          </div>
        </figure>

        <div className="pair">
          <figure className="a">
            <div className="ph">
              <span>photo — lobby.jpg</span>
            </div>
            <figcaption className="cap">
              <div className="l">
                <span className="num">01</span>
                <span className="ttl">Лобби</span>
              </div>
              <p className="desc">
                Двусветное пространство с натуральным камнем и латунными деталями.
              </p>
            </figcaption>
          </figure>

          <figure className="b">
            <div className="ph">
              <span>photo — courtyard.jpg</span>
            </div>
            <figcaption className="cap">
              <div className="l">
                <span className="num">02</span>
                <span className="ttl">Двор</span>
              </div>
              <p className="desc">
                Приватный сад без машин — тишина в центре города.
              </p>
            </figcaption>
          </figure>
        </div>

        <div className="footer-line">
          <span>Est. 2026</span>
          <span>Москва</span>
        </div>
      </div>
    </section>
  );
}
