import { Heart, Leaf, ShieldCheck } from "lucide-react";
import { RequestButton } from "@/components/site/request-button";
import { HistoryTimeline } from "@/components/site/history-timeline";
import { MissionSection } from "@/components/site/mission-section";
import { ValuesSection } from "@/components/site/values-section";

export const metadata = {
  title: "О VitaResort — VitaResort",
  description:
    "История и ценности сети санаторно-курортных учреждений VitaResort.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <div className="section-kicker">Место для хорошего самочувствия</div>
          <h1 className="page-title">Мы — VitaResort</h1>
          <p>
            Сеть санаторно-курортных мест, объединённых простой идеей: отдых
            должен помогать жить лучше.
          </p>
        </div>
      </section>
      <section className="feature-band">
        <div
          className="feature-image"
          role="img"
          aria-label="Природа у курортного комплекса"
        />
        <div className="feature-copy">
          <div className="section-kicker">Наша философия</div>
          <h2>
            Больше внимания.
            <br />
            Меньше спешки.
          </h2>
          <p>
            Мы верим в силу простых вещей: свежего воздуха, тёплого отношения,
            красивых пейзажей и времени, которое вы посвящаете себе.
          </p>
          <p>
            Поэтому в VitaResort мы объединяем комфортные курорты и команду, для
            которой гостеприимство — это прежде всего искренняя забота.
          </p>
        </div>
      </section>
      <HistoryTimeline />
      <MissionSection />
      <ValuesSection />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-panel">
            <div>
              <h2>Откройте VitaResort</h2>
              <p>Ваше место для отдыха уже ждёт.</p>
            </div>
            <RequestButton
              className="button button-light"
              options={{ kind: "consultation" }}
            >
              Получить консультацию <span aria-hidden="true">→</span>
            </RequestButton>
          </div>
        </div>
      </section>
    </main>
  );
}
