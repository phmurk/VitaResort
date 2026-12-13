"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  MapPin,
  RotateCcw,
  Sparkles,
  Star,
} from "lucide-react";
import type { Resort } from "@/lib/resorts";
import { RequestButton } from "@/components/site/request-button";

type Answers = {
  goal: string;
  profile: string;
  procedures: string[];
  climate: string;
  duration: string;
  budget: string;
};

type QuizOption = {
  id: string;
  title: string;
  hint: string;
};

type QuizStep = {
  key: keyof Answers;
  kicker: string;
  question: string;
  subtitle: string;
  multi?: boolean;
  options: QuizOption[];
};

const quizSteps: QuizStep[] = [
  {
    key: "goal",
    kicker: "Шаг 1 · Цель поездки",
    question: "Какая главная задача вашего отдыха?",
    subtitle: "Это поможет определить интенсивность лечебной программы.",
    options: [
      {
        id: "treatment",
        title: "Полноценное лечение и профилактика",
        hint: "Диагностика, курс процедур и контроль лечащего врача",
      },
      {
        id: "antistress",
        title: "Снять стресс и восстановить сон",
        hint: "Тишина у воды, мягкое водолечение и перезагрузка нервной системы",
      },
      {
        id: "rehab",
        title: "Реабилитация спины, суставов или после болезни",
        hint: "Грязелечение, ЛФК, восстановление подвижности и дыхания",
      },
      {
        id: "preventive",
        title: "Спокойный оздоровительный отдых с семьёй",
        hint: "Чистый воздух, прогулки, бассейн и лёгкое общеукрепляющее меню",
      },
    ],
  },
  {
    key: "profile",
    kicker: "Шаг 2 · Лечебный профиль",
    question: "Какое направление здоровья для вас приоритетно?",
    subtitle: "Мы сопоставим его с профилями санаториев сети VitaResort.",
    options: [
      {
        id: "Кардиология и сосуды",
        title: "Сердце и сосуды",
        hint: "Нормализация давления, минеральные ванны и терренкур",
      },
      {
        id: "Органы дыхания",
        title: "Органы дыхания и иммунитет",
        hint: "Галокамера, хвойная аэротерапия и ингаляции",
      },
      {
        id: "Нервная система и сон",
        title: "Нервная система и сон",
        hint: "Жемчужные и хвойные ванны, кедровая бочка, релаксация",
      },
      {
        id: "Опорно-двигательный аппарат",
        title: "Спина, суставы и позвоночник",
        hint: "Грязевые аппликации, вытяжение и кинезиотерапия",
      },
      {
        id: "ЖКТ и обмен веществ",
        title: "Пищеварение и обмен веществ",
        hint: "Питьевые бюветы минеральной воды и диетическое питание",
      },
    ],
  },
  {
    key: "procedures",
    kicker: "Шаг 3 · Направления процедур",
    question: "Какие процедуры вы хотели бы включить в программу?",
    subtitle: "Можно выбрать один или несколько вариантов.",
    multi: true,
    options: [
      {
        id: "balneo",
        title: "Бальнеотерапия и минеральные ванны",
        hint: "Хвойно-жемчужные, углекислые, рассольные и йодобромные ванны",
      },
      {
        id: "mud",
        title: "Грязелечение и тепловые процедуры",
        hint: "Сапропелевые, торфяные и озокерито-парафиновые аппликации",
      },
      {
        id: "drinking",
        title: "Питьевое лечение и диетотерапия",
        hint: "Природные минеральные источники, бювет и индивидуальные диет-столы",
      },
      {
        id: "climate",
        title: "Климатотерапия, соляная пещера и ЛФК",
        hint: "Галокамера, дыхательная гимнастика, скандинавская ходьба и бассейн",
      },
    ],
  },
  {
    key: "climate",
    kicker: "Шаг 4 · Природа и климат",
    question: "В какой природной обстановке вам комфортнее отдыхать?",
    subtitle: "Курорты VitaResort расположены в разных регионах Беларуси.",
    options: [
      {
        id: "lake",
        title: "Крупное озеро и сосновый берег",
        hint: "Свежий озёрный бриз (Нарочь, Браславские озёра)",
      },
      {
        id: "forest",
        title: "Заповедный лес и тихая река",
        hint: "Хвойно-дубовые массивы (Свитязь, Беловежская пуща, Березина)",
      },
      {
        id: "south",
        title: "Более мягкий и солнечный юг",
        hint: "Полесье, тёплый климат и долина реки Припять",
      },
      {
        id: "any",
        title: "Не принципиально — главное лечебная база",
        hint: "Подберём санаторий с наилучшим совпадением по процедурам",
      },
    ],
  },
  {
    key: "duration",
    kicker: "Шаг 5 · Длительность отдыха",
    question: "На сколько дней планируете поездку?",
    subtitle: "Поможет рассчитать ориентировочный бюджет и формат курса.",
    options: [
      {
        id: "7",
        title: "5–7 дней · Короткая перезагрузка",
        hint: "Базовый чекап, сон, водные процедуры и прогулки",
      },
      {
        id: "12",
        title: "10–14 дней · Классический курс",
        hint: "Оптимальная длительность для стойкого оздоровительного эффекта",
      },
      {
        id: "18",
        title: "18–21 день · Глубокая реабилитация",
        hint: "Полный санаторно-курортный цикл при хронических нагрузках",
      },
    ],
  },
  {
    key: "budget",
    kicker: "Шаг 6 · Проживание и формат",
    question: "Какой формат размещения вам подходит?",
    subtitle: "Ориентир по стоимости проживания с питанием и базовым лечением.",
    options: [
      {
        id: "economy",
        title: "Рациональный стандарт · до 250 BYN / сутки",
        hint: "Уютный стандартный номер с полным базовым комплексом",
      },
      {
        id: "comfort",
        title: "Повышенный комфорт · 250–340 BYN / сутки",
        hint: "Просторный номер или полулюкс с балконом и видом на природу",
      },
      {
        id: "family",
        title: "Семейный или люкс-формат · от 340 BYN / сутки",
        hint: "Размещение с семьёй или двухкомнатные апартаменты у воды",
      },
    ],
  },
];

const initialAnswers: Answers = {
  goal: "",
  profile: "",
  procedures: [],
  climate: "",
  duration: "",
  budget: "",
};

function scoreResort(resort: Resort, answers: Answers) {
  let score = 0;
  const reasons: string[] = [];

  // 1. Лечебный профиль
  if (answers.profile && resort.profiles.includes(answers.profile)) {
    score += 40;
    reasons.push(`Ведущий профиль: ${answers.profile}`);
  }

  // 2. Процедуры из XML
  const procText = resort.procedures
    .map((p) => `${p.category} ${p.name}`.toLocaleLowerCase("ru"))
    .join(" ");

  let procHits = 0;
  if (
    answers.procedures.includes("balneo") &&
    /бальнео|водолеч|ванн/.test(procText)
  ) {
    score += 12;
    procHits += 1;
  }
  if (
    answers.procedures.includes("mud") &&
    /грязел|парафин|озокерит|сапропел|торф/.test(procText)
  ) {
    score += 12;
    procHits += 1;
  }
  if (
    answers.procedures.includes("drinking") &&
    (/питьев|бювет|минеральн/.test(procText) ||
      resort.profiles.includes("ЖКТ и обмен веществ"))
  ) {
    score += 12;
    procHits += 1;
  }
  if (
    answers.procedures.includes("climate") &&
    /климато|гало|спелео|ингал|терренкур|кинезио|лфк|бассейн/.test(procText)
  ) {
    score += 12;
    procHits += 1;
  }
  if (procHits > 0) {
    reasons.push("Есть выбранные вами виды лечебных процедур");
  }

  // 3. Цель поездки
  if (
    answers.goal === "antistress" &&
    resort.profiles.includes("Нервная система и сон")
  ) {
    score += 15;
    reasons.push("Специализация на восстановлении сна и снятии стресса");
  } else if (
    answers.goal === "rehab" &&
    (resort.profiles.includes("Опорно-двигательный аппарат") ||
      resort.profiles.includes("Органы дыхания"))
  ) {
    score += 15;
    reasons.push("Сильная база медицинской реабилитации");
  } else if (answers.goal === "treatment" && resort.procedures.length >= 3) {
    score += 12;
  } else if (
    answers.goal === "preventive" &&
    resort.rooms.some(
      (r) => r.capacity.includes("3") || r.capacity.includes("4"),
    )
  ) {
    score += 12;
    reasons.push("Подходит для семейного размещения");
  }

  // 4. Климат и природа
  const placeText =
    `${resort.location} ${resort.region} ${resort.type}`.toLocaleLowerCase(
      "ru",
    );
  if (
    answers.climate === "lake" &&
    (resort.accent === "sea" || /нароч|браслав|озер|озёр/.test(placeText))
  ) {
    score += 16;
    reasons.push(`Природа у озера: ${resort.location}`);
  } else if (
    answers.climate === "forest" &&
    (resort.accent === "forest" ||
      resort.accent === "mountain" ||
      /свитяз|пуща|березин|бор|лес/.test(placeText))
  ) {
    score += 16;
    reasons.push(`Лесная и заповедная зона: ${resort.location}`);
  } else if (
    answers.climate === "south" &&
    (resort.accent === "sun" || /припят|гомельск|брестск/.test(placeText))
  ) {
    score += 16;
    reasons.push(`Мягкий южный климат: ${resort.region}`);
  } else if (answers.climate === "any") {
    score += 8;
  }

  // 5. Бюджет и номера
  const basePrice = Number(resort.price) || 0;
  if (answers.budget === "economy" && basePrice <= 250) {
    score += 10;
    reasons.push(`Стоимость от ${basePrice} BYN / сутки укладывается в бюджет`);
  } else if (
    answers.budget === "comfort" &&
    basePrice >= 235 &&
    basePrice <= 270
  ) {
    score += 10;
  } else if (
    answers.budget === "family" &&
    resort.rooms.some(
      (r) =>
        r.capacity.includes("4") ||
        r.name.toLocaleLowerCase("ru").includes("люкс"),
    )
  ) {
    score += 10;
    reasons.push("Доступны семейные номера и просторные люксы");
  }

  // Бонус за рейтинг
  score += Math.round((Number(resort.rating) || 4.7) * 2);

  return { resort, score, reasons };
}

export function ResortQuiz({ resorts }: { resorts: Resort[] }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>(initialAnswers);
  const [showResult, setShowResult] = useState(false);

  const currentStep = quizSteps[stepIndex];
  const progress = showResult
    ? 100
    : Math.round(((stepIndex + 1) / quizSteps.length) * 100);

  const canProceed = useMemo(() => {
    if (!currentStep) return false;
    const val = answers[currentStep.key];
    return Array.isArray(val) ? val.length > 0 : val !== "";
  }, [answers, currentStep]);

  const ranked = useMemo(() => {
    return resorts
      .map((resort) => scoreResort(resort, answers))
      .sort((a, b) => b.score - a.score);
  }, [resorts, answers]);

  const selectOption = (optionId: string) => {
    const key = currentStep.key;
    if (currentStep.multi) {
      setAnswers((prev) => {
        const current = prev.procedures;
        const exists = current.includes(optionId);
        return {
          ...prev,
          procedures: exists
            ? current.filter((item) => item !== optionId)
            : [...current, optionId],
        };
      });
      return;
    }

    setAnswers((prev) => ({ ...prev, [key]: optionId }));
  };

  const handleNext = () => {
    if (stepIndex < quizSteps.length - 1) {
      setStepIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleBack = () => {
    if (showResult) {
      setShowResult(false);
      return;
    }
    if (stepIndex > 0) {
      setStepIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    setAnswers(initialAnswers);
    setStepIndex(0);
    setShowResult(false);
  };

  if (showResult && ranked.length > 0) {
    const best = ranked[0];
    const alternatives = ranked.slice(1, 3);
    const days = Number(answers.duration) || 12;
    const estimatedTotal = (Number(best.resort.price) || 0) * days;

    return (
      <div className="quiz-result">
        <div className="quiz-result-banner">
          <div className="quiz-result-copy">
            <div className="section-kicker">
              <Sparkles
                size={14}
                className="quiz-inline-icon"
                aria-hidden="true"
              />
              Персональная рекомендация VitaResort
            </div>
            <h2>{best.resort.name}</h2>
            <div className="quiz-result-meta">
              <span>
                <MapPin size={14} aria-hidden="true" /> {best.resort.location} ·{" "}
                {best.resort.region}
              </span>
              <span className="rating">
                <Star aria-hidden="true" /> {best.resort.rating}
              </span>
            </div>
            <p className="quiz-result-desc">{best.resort.description}</p>

            <ul className="quiz-reasons">
              {(best.reasons.length
                ? best.reasons
                : best.resort.profiles.map((p) => `Профиль: ${p}`)
              )
                .slice(0, 4)
                .map((reason) => (
                  <li key={reason}>
                    <Check size={15} aria-hidden="true" />
                    <span>{reason}</span>
                  </li>
                ))}
            </ul>

            <div className="quiz-result-summary">
              <div>
                <span className="quiz-summary-label">
                  Ориентир на {days} дней
                </span>
                <strong className="quiz-summary-value">
                  от {estimatedTotal.toLocaleString("ru-RU")} BYN
                </strong>
              </div>
              <div>
                <span className="quiz-summary-label">В сутки с лечением</span>
                <strong className="quiz-summary-value">
                  от {Number(best.resort.price).toLocaleString("ru-RU")} BYN
                </strong>
              </div>
            </div>

            <div className="quiz-result-actions">
              <RequestButton
                className="button"
                options={{
                  kind: "booking",
                  resortName: best.resort.name,
                  programName: answers.profile || undefined,
                }}
              >
                Оформить заявку в этот санаторий
              </RequestButton>
              <Link
                className="button button-light"
                href={`/resorts/${best.resort.id}`}
              >
                Открыть карточку санатория{" "}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <button type="button" className="text-link" onClick={handleReset}>
                <RotateCcw size={14} aria-hidden="true" /> Пройти квиз заново
              </button>
            </div>
          </div>

          <div className="quiz-result-media">
            <img
              src={best.resort.image}
              alt={`Санаторий «${best.resort.name}»`}
            />
            <div className="quiz-result-nutrition">
              <Calendar size={15} aria-hidden="true" />
              <span>{best.resort.nutrition.type}</span>
            </div>
          </div>
        </div>

        {alternatives.length > 0 && (
          <div className="quiz-alternatives">
            <h3>Также вам могут подойти</h3>
            <div className="quiz-alt-grid">
              {alternatives.map(({ resort }) => (
                <article key={resort.id} className="quiz-alt-card">
                  <div className="card-location">
                    <MapPin size={13} aria-hidden="true" /> {resort.location} ·{" "}
                    {resort.region}
                  </div>
                  <h4>{resort.name}</h4>
                  <p>{resort.description}</p>
                  <div className="quiz-alt-profiles">
                    {resort.profiles.join(" · ")}
                  </div>
                  <div className="card-bottom">
                    <div className="price">
                      от {Number(resort.price).toLocaleString("ru-RU")} BYN{" "}
                      <small>/ сутки</small>
                    </div>
                    <Link className="text-link" href={`/resorts/${resort.id}`}>
                      Подробнее <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="quiz-box">
      <div className="quiz-progress-head">
        <span className="section-kicker">{currentStep.kicker}</span>
        <span className="quiz-step-counter">
          Вопрос {stepIndex + 1} из {quizSteps.length}
        </span>
      </div>

      <div className="quiz-progress-track" aria-hidden="true">
        <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
      </div>

      <h2 className="quiz-question">{currentStep.question}</h2>
      <p className="quiz-subtitle">{currentStep.subtitle}</p>

      <div className="quiz-options">
        {currentStep.options.map((option) => {
          const val = answers[currentStep.key];
          const isSelected = Array.isArray(val)
            ? val.includes(option.id)
            : val === option.id;

          return (
            <button
              key={option.id}
              type="button"
              className={`quiz-option${isSelected ? " is-selected" : ""}`}
              aria-pressed={isSelected}
              onClick={() => selectOption(option.id)}
            >
              <span className="quiz-option-check" aria-hidden="true">
                {isSelected && <Check size={14} />}
              </span>
              <span className="quiz-option-body">
                <strong>{option.title}</strong>
                <span>{option.hint}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="quiz-footer">
        <button
          type="button"
          className="button button-light"
          disabled={stepIndex === 0}
          onClick={handleBack}
        >
          <ArrowLeft size={15} aria-hidden="true" /> Назад
        </button>

        <div className="quiz-footer-right">
          <button type="button" className="text-link" onClick={handleNext}>
            Пропустить шаг
          </button>
          <button
            type="button"
            className="button"
            disabled={!canProceed}
            onClick={handleNext}
          >
            {stepIndex === quizSteps.length - 1
              ? "Показать результат"
              : "Следующий шаг"}{" "}
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
