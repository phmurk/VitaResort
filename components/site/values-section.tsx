"use client";

import { useState } from "react";
import {
  Award,
  Eye,
  HeartHandshake,
  HeartPulse,
  RotateCw,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

const valuesList = [
  {
    num: "01",
    title: "Здоровье как приоритет",
    description:
      "Медицинская составляющая является основой деятельности сети. Все решения — от выбора лечебных профилей до организации питания — принимаются с учётом их влияния на здоровье и восстановление гостей.",
    Icon: HeartPulse,
  },
  {
    num: "02",
    title: "Индивидуальный подход",
    description:
      "Каждому гостю назначается персональный лечащий врач, а программа оздоровления формируется с учётом показаний, противопоказаний и предпочтений. Универсальных программ, не учитывающих индивидуальные особенности, в сети не применяется.",
    Icon: UserCheck,
  },
  {
    num: "03",
    title: "Достоверность информации",
    description:
      "Информация о лечебных профилях, процедурах, условиях проживания и стоимости услуг представлена в полном и структурированном виде. Сеть не скрывает противопоказаний и ограничений, связанных с отдельными процедурами.",
    Icon: Eye,
  },
  {
    num: "04",
    title: "Единые стандарты качества",
    description:
      "Все санатории сети работают по единым протоколам диагностики и лечения, а также единым стандартам сервиса. Независимо от выбранного учреждения гость получает сопоставимый уровень медицинского обслуживания и комфорта.",
    Icon: ShieldCheck,
  },
  {
    num: "05",
    title: "Профессионализм персонала",
    description:
      "Медицинское сопровождение осуществляют врачи с профильной квалификацией и опытом работы в санаторно-курортной сфере. Сеть обеспечивает регулярное повышение квалификации сотрудников и контроль соответствия их компетенций актуальным стандартам.",
    Icon: Award,
  },
  {
    num: "06",
    title: "Забота о каждом госте",
    description:
      "Взаимодействие с гостями строится на внимании к их потребностям и уважении к их выбору. Сеть стремится к тому, чтобы пребывание в санатории сочеталось с комфортом, спокойствием и возможностью восстановить ресурсы организма.",
    Icon: HeartHandshake,
  },
];

export function ValuesSection() {
  const [flippedNum, setFlippedNum] = useState<string | null>(null);

  const toggleCard = (num: string) => {
    setFlippedNum((prev) => (prev === num ? null : num));
  };

  return (
    <section className="section values-section" aria-labelledby="values-title">
      <div className="container">
        <div className="section-heading">
          <div>
            <div className="section-kicker">Принципы работы</div>
            <h2 id="values-title">Ценности сети VitaResort</h2>
            <p className="values-intro">
              Деятельность сети VitaResort опирается на систему ценностей,
              определяющих подход к медицинскому обслуживанию, взаимодействию с
              гостями и организации работы учреждений.
            </p>
          </div>
        </div>

        <div className="values-grid">
          {valuesList.map(({ num, title, description, Icon }) => {
            const isFlipped = flippedNum === num;
            return (
              <button
                key={num}
                type="button"
                className={`value-card${isFlipped ? " is-flipped" : ""}`}
                aria-pressed={isFlipped}
                aria-label={`${title}. Нажмите, чтобы перевернуть карточку`}
                onClick={() => toggleCard(num)}
              >
                <span className="value-card-inner">
                  {/* Лицевая сторона — только название */}
                  <span className="value-face value-face--front">
                    <span className="value-head">
                      <span className="value-icon" aria-hidden="true">
                        <Icon size={20} />
                      </span>
                      <span className="value-num">{num}</span>
                    </span>

                    <strong className="value-title">{title}</strong>

                    {/* <span className="value-hint" aria-hidden="true">
                      <span>Подробнее</span>
                      <RotateCw size={13} />
                    </span> */}
                  </span>

                  {/* Обратная сторона — подробный текст шрифтом поменьше */}
                  <span className="value-face value-face--back">
                    {/* <span className="value-back-title">{title}</span> */}
                    <span className="value-back-text">{description}</span>
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
