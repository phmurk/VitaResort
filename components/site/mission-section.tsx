export function MissionSection() {
  return (
    <section
      className="section mission-section"
      aria-labelledby="mission-title"
    >
      <div className="container">
        <div className="mission-panel">
          <div className="mission-copy">
            <div className="mission-kicker">Ориентиры сети</div>
            <h2 id="mission-title">Миссия VitaResort</h2>

            <p className="mission-lead">
              Миссия сети санаторно-курортных учреждений VitaResort состоит в
              сохранении и восстановлении здоровья гостей посредством
              комплексного применения природных лечебных факторов, современных
              методов диагностики и индивидуально подобранных программ
              оздоровления.
            </p>

            <div className="mission-divider" aria-hidden="true" />

            <p className="mission-text">
              Деятельность сети основана на понимании здоровья как ключевого
              ресурса качества жизни: санаторно-курортное лечение
              рассматривается как часть системы профилактики и реабилитации,
              направленной на снижение риска хронических заболеваний и
              восстановление работоспособности. Сеть стремится к тому, чтобы
              выбор санатория и программы оздоровления был понятным и прозрачным
              для пользователя, а качество услуг оставалось единым во всех
              учреждениях сети — от квалификации медицинского персонала до
              условий размещения и питания.
            </p>

            <div className="mission-pillars">
              <span>Природные лечебные факторы</span>
              <span aria-hidden="true">·</span>
              <span>Современная диагностика</span>
              <span aria-hidden="true">·</span>
              <span>Единые стандарты качества</span>
            </div>
          </div>

          <div className="mission-visual">
            <img
              className="mission-img"
              src="/images/fasad.jpg"
              alt="Природа и лесной берег у санатория VitaResort"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
