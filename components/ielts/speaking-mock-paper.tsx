"use client"

import type { ReactNode } from "react"

type QuizQuestion = {
  id?: string
}

type SpeakingPart = {
  heading: string
  minutes: string
  prompt: string
  points: string[]
}

const TESTS: Record<1 | 2 | 3 | 4 | 5, { title: string; parts: SpeakingPart[] }> = {
  1: {
    title: "Academic Speaking Practice Test 1",
    parts: [
      {
        heading: "Part 1",
        minutes: "4–5 minutes",
        prompt:
          "The examiner asks you about yourself, your home, work or studies and other familiar topics. Topic: People you study/work with.",
        points: [
          "Who do you spend most time studying/working with? [Why?]",
          "What kinds of things do you study/work on with other people? [Why?]",
          "Are there times when you study/work better by yourself? [Why/Why not?]",
          "Is it important to like the people you study/work with? [Why/Why not?]",
        ],
      },
      {
        heading: "Part 2",
        minutes: "3–4 minutes, including 1 minute to prepare",
        prompt: "Describe a tourist attraction you enjoyed visiting.",
        points: [
          "what this tourist attraction is",
          "when and why you visited it",
          "what you did there",
          "and explain why you enjoyed visiting this tourist attraction",
        ],
      },
      {
        heading: "Part 3",
        minutes: "4–5 minutes",
        prompt: "Discussion topics: different kinds of tourist attractions, and the importance of international tourism.",
        points: [
          "What are the most popular tourist attractions in your country?",
          "How do the types of tourist attractions that younger people like to visit compare with those that older people like to visit?",
          "Do you agree that some tourist attractions (e.g. national museums/galleries) should be free to visit?",
          "Why is tourism important to a country?",
          "What are the benefits to individuals of visiting another country as tourists?",
          "How necessary is it for tourists to learn the language of the country they're visiting?",
        ],
      },
    ],
  },
  2: {
    title: "Academic Speaking Practice Test 2",
    parts: [
      {
        heading: "Part 1",
        minutes: "4–5 minutes",
        prompt:
          "The examiner asks you about yourself, your home, work or studies and other familiar topics. Topic: Flowers and plants.",
        points: [
          "Do you have a favourite flower or plant? [Why/Why not?]",
          "What kinds of flowers and plants grow near where you live? [Why/Why not?]",
          "Is it important to you to have flowers and plants in your home? [Why/Why not?]",
          "Have you ever bought flowers for someone else? [Why/Why not?]",
        ],
      },
      {
        heading: "Part 2",
        minutes: "3–4 minutes, including 1 minute to prepare",
        prompt: "Describe a review you read about a product or service.",
        points: [
          "where you read the review",
          "what the product or service was",
          "what information the review gave about the product or service",
          "and explain what you did as a result of reading this review",
        ],
      },
      {
        heading: "Part 3",
        minutes: "4–5 minutes",
        prompt: "Discussion topics: online reviews, and customer service.",
        points: [
          "What kinds of things do people write online reviews about in your country?",
          "Why do some people write online reviews?",
          "Do you think that online reviews are good for both shoppers and companies?",
          "What do you think it might be like to work in a customer service job?",
          "Do you agree that customers are more likely to complain nowadays?",
          "How important is it for companies to take all customer complaints seriously?",
        ],
      },
    ],
  },
  3: {
    title: "Academic Speaking Practice Test 3",
    parts: [
      {
        heading: "Part 1",
        minutes: "4–5 minutes",
        prompt:
          "The examiner asks you about yourself, your home, work or studies and other familiar topics. Topic: Summer.",
        points: [
          "Is summer your favourite time of year? [Why/Why not?]",
          "What do you do in summer when the weather's very hot? [Why?]",
          "Do you go on holiday every summer? [Why/Why not?]",
          "Did you enjoy the summer holidays when you were at school? [Why/Why not?]",
        ],
      },
      {
        heading: "Part 2",
        minutes: "3–4 minutes, including 1 minute to prepare",
        prompt: "Describe a luxury item you would like to own in the future.",
        points: [
          "what item you would like to own",
          "what this item looks like",
          "why you would like to own this item",
          "and explain whether you think you will ever own this item",
        ],
      },
      {
        heading: "Part 3",
        minutes: "4–5 minutes",
        prompt: "Discussion topics: expensive items, and rich people.",
        points: [
          "Which expensive items would many young people (in your country) like to buy?",
          "How do the expensive items that younger people want to buy differ from those that older people want to buy?",
          "Do you think that people are more likely to buy expensive items for their friends or for themselves?",
          "How difficult is it to become very rich in today’s world?",
          "Do you agree that money does not necessarily bring happiness?",
          "In what ways might rich people use their money to help society?",
        ],
      },
    ],
  },
  4: {
    title: "Academic Speaking Practice Test 4",
    parts: [
      {
        heading: "Part 1",
        minutes: "4–5 minutes",
        prompt:
          "The examiner asks you about yourself, your home, work or studies and other familiar topics. Topic: Fast food.",
        points: [
          "What kinds of fast food have you tried? [Why/Why not?]",
          "Do you ever use a microwave to cook food quickly? [Why/Why not?]",
          "How popular are fast food restaurants where you live? [Why/Why not?]",
          "When would you go to a fast-food restaurant? [Why/Why not?]",
        ],
      },
      {
        heading: "Part 2",
        minutes: "3–4 minutes, including 1 minute to prepare",
        prompt:
          "Describe some technology (e.g. an app, phone, software program) that you decided to stop using.",
        points: [
          "when and where you got this technology",
          "why you started using this technology",
          "why you decided to stop using it",
          "and explain how you feel about the decision you made",
        ],
      },
      {
        heading: "Part 3",
        minutes: "4–5 minutes",
        prompt: "Discussion topics: computer games, and technology in the classroom.",
        points: [
          "What kinds of computer games do people play in your country?",
          "Why do people enjoy playing computer games?",
          "Do you think that all computer games should have a minimum age for players?",
          "In what ways can technology in the classroom be helpful?",
          "Do you agree that students are often better at using technology than their teachers?",
          "Do you believe that computers will ever replace human teachers?",
        ],
      },
    ],
  },
  // Archived original mock 5 (kept for any leftover quiz rows)
  5: {
    title: "Academic Speaking Practice Test 5 (Archived)",
    parts: [
      {
        heading: "Part 1",
        minutes: "4–5 minutes",
        prompt: "Answer these questions about journeys. Give a short answer of two or three sentences for each one.",
        points: [
          "How do you usually travel around your area?",
          "What is a journey you take often?",
          "Do you prefer short trips or longer journeys?",
          "Has travel become easier where you live?",
        ],
      },
      {
        heading: "Part 2",
        minutes: "3–4 minutes, including 1 minute to prepare",
        prompt: "Describe a short trip you took inside your own country.",
        points: [
          "where you went",
          "who you went with",
          "what you did",
          "and explain why you remember that trip",
        ],
      },
      {
        heading: "Part 3",
        minutes: "4–5 minutes",
        prompt: "We have been talking about travel. Discuss these questions with longer answers.",
        points: [
          "How does tourism affect the environment?",
          "Why do some people prefer to travel alone?",
          "Should governments encourage more domestic tourism?",
        ],
      },
    ],
  },
}

export function speakingMockNumber(title: string, count: number) {
  const match = title.match(/speaking\s*[—-]\s*mock test\s*([1-5])(?!\s*\(archived\))/i)
  if (!match || count < 3) return 0
  const number = Number(match[1])
  return number >= 1 && number <= 5 ? number : 0
}

export function speakingMockIds(questions: QuizQuestion[]) {
  return questions
    .slice(0, 3)
    .map((question) => question.id)
    .filter((id): id is string => Boolean(id))
}

export function SpeakingMockPaper({
  test,
  onFocus,
  inputRef,
  renderAudio,
}: {
  test: 1 | 2 | 3 | 4 | 5
  onFocus: (index: number) => void
  inputRef: (index: number, el: HTMLElement | null) => void
  renderAudio: (index: number) => ReactNode
}) {
  const paper = TESTS[test]

  return (
    <div className="space-y-10 rounded-xl border border-slate-200 bg-white px-4 py-6 text-slate-800 shadow-sm dark:border-border dark:bg-card dark:text-slate-100 sm:px-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold uppercase tracking-wide text-[#1a237e] dark:text-indigo-200 sm:text-3xl">
          {paper.title}
        </h1>
        <p className="text-sm text-slate-500">Cambridge IELTS 16 Academic</p>
        <p>
          This practice follows the usual three-part speaking test and allows 15 minutes. Record each
          part separately. Speak for at least 60 seconds in each recording. This checks length only.
          It is not an examiner score.
        </p>
      </div>

      {paper.parts.map((part, index) => (
        <section
          key={part.heading}
          ref={(el) => inputRef(index, el)}
          onClick={() => onFocus(index)}
          className={
            index === 0
              ? "scroll-mt-56 space-y-4"
              : "scroll-mt-56 space-y-4 border-t border-slate-200 pt-8 dark:border-border"
          }
        >
          <h2 className="text-2xl font-bold uppercase tracking-wide text-[#1a237e] dark:text-indigo-200">
            {part.heading}
          </h2>
          <p>About {part.minutes}.</p>
          <p>
            <strong>{part.prompt}</strong>
          </p>
          {part.heading === "Part 2" ? <p>You should say:</p> : null}
          <ul className="list-disc space-y-1 pl-5">
            {part.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          {part.heading === "Part 2" ? (
            <p>You have one minute to prepare. You can make notes, then speak for one to two minutes.</p>
          ) : null}
          {renderAudio(index)}
        </section>
      ))}
    </div>
  )
}
