import React from 'react';
import { quizQuestions } from '../data/quizQuestions';
import PageHero from '../components/PageHero';
import QuizSection from '../components/QuizSection';

const QuizPage: React.FC = () => {
  return (
    <>
      <PageHero
        eyebrow="Quiz bíblico"
        title="Teste sua compreensão da Palavra"
        description={`${quizQuestions.length} perguntas sobre a pastoral desta semana. Escolha entre o modo estudo, com feedback imediato, ou o modo teste, com resultado ao final.`}
      />

      <section className="section bg-white">
        <div className="container-page">
          <QuizSection questions={quizQuestions} />
        </div>
      </section>
    </>
  );
};

export default QuizPage;
