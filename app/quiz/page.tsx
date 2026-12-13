import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ResortQuiz } from "@/components/site/resort-quiz";
import { getResorts } from "@/lib/resorts";

export const metadata = {
  title: "Подбор курорта — VitaResort",
  description:
    "Интерактивный пошаговый подбор санатория VitaResort по лечебному профилю, климату и условиям отдыха.",
};

export default async function QuizPage() {
  const resorts = await getResorts();

  return (
    <main>
      <section className="page-intro">
        <div className="container">
          <Link className="text-link" href="/">
            <ArrowLeft size={15} aria-hidden="true" /> На главную
          </Link>
          <div className="section-kicker" style={{ marginTop: 18 }}>
            Индивидуальный подбор
          </div>
          <h1 className="page-title">Подбор санатория VitaResort</h1>
          <p>
            Ответьте на 6 вопросов о целях оздоровления, желаемых процедурах и
            природе — система подберёт наиболее подходящее учреждение сети.
          </p>
        </div>
      </section>

      <section className="section quiz-section">
        <div className="container">
          <ResortQuiz resorts={resorts} />
        </div>
      </section>
    </main>
  );
}
