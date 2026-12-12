import React, { useState, useReducer, useEffect } from 'react';
import { CheckCircle, Award } from 'lucide-react';
import { FaRegLightbulb } from 'react-icons/fa';
import { QuizSectionProps, QuizState } from '../types';

type QuizAction =
  | { type: 'ANSWER_QUESTION'; answer: number }
  | { type: 'NEXT_QUESTION' }
  | { type: 'COMPLETE_QUIZ'; questions: QuizSectionProps['questions'] }
  | { type: 'RESET_QUIZ' };

const quizReducer = (state: QuizState, action: QuizAction): QuizState => {
  switch (action.type) {
    case 'ANSWER_QUESTION': {
      const newAnswers = [...state.answers];
      newAnswers[state.currentQuestion] = action.answer;
      return { ...state, answers: newAnswers };
    }
    case 'NEXT_QUESTION':
      return { ...state, currentQuestion: state.currentQuestion + 1 };
    case 'COMPLETE_QUIZ': {
      const score = state.answers.reduce((acc, answer, index) => {
        return acc + (answer === action.questions[index].correctAnswer ? 1 : 0);
      }, 0);
      return { ...state, score, isCompleted: true };
    }
    case 'RESET_QUIZ':
      return { currentQuestion: 0, answers: [], score: 0, isCompleted: false };
    default:
      return state;
  }
};

const QuizSection: React.FC<QuizSectionProps> = ({ questions }) => {
  const QUIZ_VERSION = '13-12-2026';
  const quizKey = `quiz_${QUIZ_VERSION}`;

  const savedState = localStorage.getItem(quizKey);
  const parsedState: QuizState = savedState
    ? JSON.parse(savedState)
    : { currentQuestion: 0, answers: [], score: 0, isCompleted: false };

  const initialMode: 'estudo' | 'teste' | null = null;
  const [quizState, dispatch] = useReducer(quizReducer, parsedState);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [mode, setMode] = useState<'estudo' | 'teste' | null>(initialMode);
  const [showFeedback, setShowFeedback] = useState(false);

  useEffect(() => {
    localStorage.setItem(quizKey, JSON.stringify(quizState));
  }, [quizState, quizKey]);

  const currentQuestion = questions[quizState.currentQuestion];
  const progress = ((quizState.currentQuestion + 1) / questions.length) * 100;

  // ---- Funções ----
  const handleSelectOption = (answerIndex: number) => {
    if (quizState.isCompleted || showFeedback) return;
    setSelectedAnswer(answerIndex);
  };

  const handleConfirmAnswer = () => {
    if (selectedAnswer === null) return;
    dispatch({ type: 'ANSWER_QUESTION', answer: selectedAnswer });
    if (mode === 'estudo') setShowFeedback(true);
    else handleNextQuestion();
  };

  const handleNextQuestion = () => {
    if (quizState.currentQuestion < questions.length - 1) {
      dispatch({ type: 'NEXT_QUESTION' });
      setSelectedAnswer(null);
      setShowFeedback(false);
    } else {
      dispatch({ type: 'COMPLETE_QUIZ', questions });

      const countKey = `quiz_count_${QUIZ_VERSION}`;
      const currentCount = Number(localStorage.getItem(countKey) || 0);
      localStorage.setItem(countKey, String(currentCount + 1));
    }
  };

  const handleReset = () => {
    dispatch({ type: 'RESET_QUIZ' });
    setMode(null);
    setSelectedAnswer(null);
    setShowFeedback(false);
    localStorage.removeItem(quizKey);
  };

  // ---- Escolha do modo ----
  if (!mode) {
    return (
      <section id="quiz" className="section bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <FaRegLightbulb size={26} aria-hidden="true" />
            </span>
            <h2 className="mt-6 text-3xl font-semibold text-brand-900">Escolha o modo do Quiz</h2>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <button
                onClick={() => {
                  if (quizState.isCompleted) handleReset();
                  setMode('estudo');
                }}
                className="rounded-3xl border border-brand-100 bg-brand-50 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:bg-white hover:shadow-card"
              >
                <span className="block text-lg font-semibold text-brand-900">📝 Modo Estudo</span>
                <span className="mt-1 block text-sm text-slate-500">feedback imediato</span>
              </button>

              <button
                onClick={() => {
                  if (quizState.isCompleted) handleReset();
                  setMode('teste');
                }}
                className="rounded-3xl border border-blue-100 bg-blue-50 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:bg-white hover:shadow-card"
              >
                <span className="block text-lg font-semibold text-blue-900">🎯 Modo Teste</span>
                <span className="mt-1 block text-sm text-slate-500">resultado só no final</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ---- Resultado final ----
  if (quizState.isCompleted) {
    const countKey = `quiz_count_${QUIZ_VERSION}`;
    const timesTaken = Number(localStorage.getItem(countKey) || 0);

    return (
      <section id="quiz" className="section bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl">
            <div className="card p-8 text-center sm:p-10">
              <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Award size={34} aria-hidden="true" />
              </span>
              <h2 className="mt-6 text-3xl font-semibold text-brand-900">Quiz Concluído!</h2>
              <div className="mt-4 font-display text-6xl font-semibold text-brand-700">
                {quizState.score}/{questions.length}
              </div>
              <p className="mt-4 text-slate-600">
                {quizState.score === questions.length
                  ? 'Parabéns! Você acertou todas as questões!'
                  : quizState.score >= questions.length * 0.7
                    ? 'Muito bem! Você tem um bom conhecimento bíblico!'
                    : 'Continue estudando a Palavra de Deus!'}
              </p>
              {mode === 'teste' && (
                <div className="mt-8 space-y-4 text-left">
                  {questions.map((q, i) => {
                    const userAnswer = quizState.answers[i];
                    const isCorrect = userAnswer === q.correctAnswer;
                    return (
                      <div key={i} className="rounded-2xl border border-brand-100 bg-brand-50/60 p-4">
                        <p className="font-semibold text-brand-900">
                          {i + 1}. {q.question}
                        </p>
                        {!isCorrect && (
                          <p className="mt-1 text-sm text-red-600">
                            Sua resposta: {userAnswer !== undefined ? q.options[userAnswer] : '—'}
                          </p>
                        )}
                        <p className="mt-1 text-sm text-brand-700">
                          Alternativa correta: {q.options[q.correctAnswer]}
                        </p>
                      </div>
                    );
                  })}
                </div>
              )}
              <p className="mt-8 text-sm text-slate-500">
                Você fez este quiz <strong className="text-slate-700">{timesTaken}</strong> {timesTaken === 1 ? 'vez' : 'vezes'}.
              </p>
              <button
                onClick={handleReset}
                className="btn btn-lg btn-primary mt-6"
              >
                Refazer Quiz
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ---- Quiz ativo ----
  return (
    <section id="quiz" className="section bg-white">
      <div className="container-page">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
              <FaRegLightbulb size={24} aria-hidden="true" />
            </span>
            <h2 className="text-3xl font-semibold text-brand-900 sm:text-4xl">Quiz Bíblico</h2>
          </div>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            {mode === 'estudo'
              ? 'Aprenda com feedback imediato'
              : 'Responda sem feedback, veja o resultado no final'}
          </p>
        </div>

        <div className="mx-auto max-w-2xl">
          <div className="card overflow-hidden">
            <div className="h-1.5 w-full bg-brand-100">
              <div
                className="h-1.5 rounded-r-full bg-brand-600 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="text-center">
                <span className="text-sm font-medium text-slate-500">
                  Pergunta {quizState.currentQuestion + 1} de {questions.length}
                </span>
              </div>

              <h3 className="mt-5 text-center text-xl font-semibold text-brand-900">
                {currentQuestion.question}
              </h3>

              <div className="mt-5 text-center">
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${currentQuestion.difficulty === 'easy'
                      ? 'bg-brand-100 text-brand-700'
                      : currentQuestion.difficulty === 'medium'
                        ? 'bg-blue-100 text-blue-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                >
                  {currentQuestion.difficulty === 'easy'
                    ? 'Fácil'
                    : currentQuestion.difficulty === 'medium'
                      ? 'Média'
                      : 'Difícil'}
                </span>
              </div>

              <div className="mt-8 space-y-3">
                {currentQuestion.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === currentQuestion.correctAnswer;

                  let buttonStyle =
                    'w-full rounded-2xl border-2 p-4 text-left transition-all duration-200';

                  if (mode === 'estudo' && showFeedback) {
                    if (isCorrect)
                      buttonStyle += ' border-brand-600 bg-brand-50 text-brand-900';
                    else if (isSelected && !isCorrect)
                      buttonStyle += ' border-red-400 bg-red-50 text-red-800';
                    else buttonStyle += ' border-slate-200 opacity-70';
                  } else {
                    buttonStyle += isSelected
                      ? ' border-brand-600 bg-brand-50 text-brand-900 shadow-soft'
                      : ' border-slate-200 hover:-translate-y-0.5 hover:border-brand-400 hover:bg-brand-50/60';
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleSelectOption(index)}
                      disabled={mode === 'estudo' && showFeedback}
                      aria-pressed={isSelected}
                      className={buttonStyle}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition-colors ${isSelected ? 'border-brand-600 bg-brand-600' : 'border-slate-300'
                            }`}
                        >
                          {isSelected && !showFeedback && (
                            <CheckCircle size={14} className="text-white" aria-hidden="true" />
                          )}
                        </span>
                        <span className="font-medium">{option}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Botões */}
              {mode === 'estudo' && !showFeedback && (
                <button
                  onClick={handleConfirmAnswer}
                  disabled={selectedAnswer === null}
                  className="btn btn-lg btn-primary mt-8 w-full"
                >
                  Responder
                </button>
              )}

              {mode === 'estudo' && showFeedback && selectedAnswer !== null && (
                <div className="mt-6 text-center">
                  {/* Correto ou Errado */}
                  <div
                    className={`rounded-2xl border p-5 text-left ${selectedAnswer === currentQuestion.correctAnswer
                        ? 'border-brand-200 bg-brand-50'
                        : 'border-red-200 bg-red-50'
                      }`}
                  >
                    {selectedAnswer === currentQuestion.correctAnswer ? (
                      <p className="text-lg font-bold text-brand-700">Correto!</p>
                    ) : (
                      <p className="text-lg font-bold text-red-600">Errado!</p>
                    )}

                    {/* Explicação com ícone */}
                    <div className="mt-3 flex items-start gap-2">
                      <FaRegLightbulb className="mt-1 shrink-0 text-yellow-500" size={20} aria-hidden="true" />
                      <p className="text-slate-700">
                        {currentQuestion.explanation}
                      </p>
                    </div>
                  </div>

                  {/* Botão próximo */}
                  <button
                    onClick={handleNextQuestion}
                    className="btn btn-lg btn-primary mt-4 w-full"
                  >
                    {quizState.currentQuestion === questions.length - 1
                      ? 'Finalizar Quiz'
                      : 'Próxima Pergunta'}
                  </button>
                </div>
              )}

              {mode === 'teste' && (
                <button
                  onClick={handleConfirmAnswer}
                  disabled={selectedAnswer === null}
                  className="btn btn-lg btn-primary mt-8 w-full"
                >
                  {quizState.currentQuestion === questions.length - 1
                    ? 'Finalizar Quiz'
                    : 'Próxima Pergunta'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuizSection;
