import { Accordion, AccordionContent, AccordionPanel, AccordionTitle } from "flowbite-react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { ConsultationForm } from "../ConsultationForm";
import { Button } from "../ui/button";
import { Card, CardDescription, CardTitle } from "../ui/card";
import {
  contactLinks,
  coreValues,
  environmentItems,
  expertiseStats,
  faqItems,
  instructorHighlights,
  learningStages,
  proofPoints,
} from "../../content";

const storySteps = ["질문", "탐구", "구조", "설계", "검증", "해결", "성장"] as const;
const classroomImageUrl = "/unsplash-classroom.jpg";

export function LandingSections() {
  return (
    <>
      <section className="section why-section" id="why">
        <div className="section-heading">
          <p className="eyebrow">WHY CQ LAB</p>
          <h2>
            질문에서 시작해
            <br />
            해결까지 스스로 이어가는 힘
          </h2>
          <p>
            씨큐랩은 문제를 읽고, 조건을 정리하고, 해결 전략을 세우는 과정을 중요하게 생각합니다.
            컴퓨터과학과 수학적 사고를 바탕으로 학생이 자신의 풀이를 코드로 완성할 수 있도록 지도합니다.
          </p>
        </div>
        <div className="value-grid">
          {coreValues.map((value) => (
            <Card className="value-card" key={value.term}>
              <span>{value.term}</span>
              <CardTitle>{value.title}</CardTitle>
              <CardDescription>{value.description}</CardDescription>
            </Card>
          ))}
        </div>
      </section>

      <section className="scroll-story" aria-label="CQ LAB 탐구 흐름">
        <div className="scroll-story__inner">
          <div className="scroll-story__sticky">
            <p className="eyebrow">CREATIVE QUEST</p>
            <h2>
              문제를 읽고
              <br />
              구조를 찾고
              <br />
              해결 방법을 설계합니다.
            </h2>
          </div>
          <div className="scroll-story__steps">
            {storySteps.map((step, index) => (
              <article key={step}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <strong>{step}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section expertise-section">
        <div className="section-heading">
          <p className="eyebrow">ACADEMIC EXPERTISE</p>
          <h2>
            깊이 있는 수업은
            <br />
            깊이 있는 전문성에서 시작됩니다.
          </h2>
        </div>
        <div className="stat-grid">
          {expertiseStats.map((stat) => (
            <article key={stat.value}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
        <div className="proof-grid">
          {proofPoints.map((point) => {
            const Icon = point.icon;
            return (
              <Card className="proof-card" key={point.title}>
                <Icon aria-hidden="true" size={26} strokeWidth={1.7} />
                <CardTitle>{point.title}</CardTitle>
                <CardDescription>{point.description}</CardDescription>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="section process-section" id="process">
        <div className="section-heading">
          <p className="eyebrow">LEARNING PROCESS</p>
          <h2>학년보다 학습 단계가 먼저 보입니다.</h2>
        </div>
        <div className="stage-list">
          {learningStages.map((stage) => (
            <article className="stage-row" key={stage.number}>
              <span>{stage.number}</span>
              <h3>{stage.title}</h3>
              <p>{stage.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section instructor-section" id="instructor">
        <figure className="instructor-photo">
          <img src={classroomImageUrl} alt="노트북으로 코딩 수업을 듣는 학생들의 참고 이미지" decoding="async" />
          <figcaption>Unsplash reference image</figcaption>
        </figure>
        <div className="instructor-copy">
          <p className="eyebrow">INSTRUCTOR</p>
          <h2>
            한 분야를 오래 깊게 공부한 사람이
            <br />
            아이의 첫 알고리즘을 지도합니다.
          </h2>
          <ul>
            {instructorHighlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section environment-section">
        <div className="section-heading">
          <p className="eyebrow">LEARNING ENVIRONMENT</p>
          <h2>
            집중이 필요한 시간에는
            <br />
            집중할 수 있는 환경이 필요합니다.
          </h2>
        </div>
        <div className="environment-grid">
          {environmentItems.map((item) => {
            const Icon = item.icon;
            return (
              <Card className="environment-card" key={item.title}>
                <Icon aria-hidden="true" size={24} strokeWidth={1.8} />
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </Card>
            );
          })}
        </div>
      </section>

      <FaqSection />
      <ConsultationSection />
    </>
  );
}

function FaqSection() {
  return (
    <section className="section faq-section" id="faq">
      <div className="section-heading">
        <p className="eyebrow">FAQ</p>
        <h2>상담 전 자주 확인하는 내용</h2>
      </div>
      <Accordion collapseAll className="faq-accordion">
        {faqItems.map((item) => (
          <AccordionPanel key={item.question}>
            <AccordionTitle>{item.question}</AccordionTitle>
            <AccordionContent>
              <p>{item.answer}</p>
            </AccordionContent>
          </AccordionPanel>
        ))}
      </Accordion>
    </section>
  );
}

function ConsultationSection() {
  return (
    <section className="consultation-section" id="consultation">
      <div className="consultation-copy">
        <p className="eyebrow">CONTACT</p>
        <h2>수업 상담 신청</h2>
        <p>
          과도한 개인정보 없이 학생의 현재 단계와 상담 가능 시간만 확인합니다. 실제 주소, 운영 시간, 지도 링크는
          확정 정보 기준으로 반영됩니다.
        </p>
        <div className="contact-actions" id="contact">
          <Button asChild variant="secondary">
            <a href={contactLinks.phone}>
              <Phone aria-hidden="true" size={18} />
              전화 상담
            </a>
          </Button>
          <Button asChild variant="secondary">
            <a href={contactLinks.instagram}>
              <MessageCircle aria-hidden="true" size={18} />
              Instagram DM
            </a>
          </Button>
          <Button asChild variant="secondary">
            <a href={contactLinks.map}>
              <MapPin aria-hidden="true" size={18} />
              지도 보기
            </a>
          </Button>
        </div>
      </div>
      <ConsultationForm />
    </section>
  );
}
