"use client"

import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

type QuizQuestion = {
  id?: string
  prompt: string
}

function wordCount(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length
}

export function isWritingMock1Quiz(title: string, count: number) {
  return /writing\s*[—-]\s*mock test 1(?!\s*\(archived\))/i.test(title) && count >= 2
}

export function writingMock1Ids(questions: QuizQuestion[]) {
  return questions
    .slice(0, 2)
    .map((question) => question.id)
    .filter((id): id is string => Boolean(id))
}

function TaskBox({
  value,
  minimum,
  onChange,
  onFocus,
}: {
  value: string
  minimum: number
  onChange: (value: string) => void
  onFocus: () => void
}) {
  const count = wordCount(value)
  return (
    <div className="space-y-2">
      <Textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onFocus={onFocus}
        placeholder="Type your response here"
        className="min-h-64 resize-y border-slate-300 bg-white text-[15px] leading-7 shadow-none dark:border-border dark:bg-background"
      />
      <p className={cn("text-xs", count >= minimum ? "text-teal-700 dark:text-teal-300" : "text-slate-500")}>
        {count} / {minimum} words. This checks length only. It is not an examiner score.
      </p>
    </div>
  )
}

export function WritingMock1Paper({
  questions,
  answers,
  onAnswer,
  onFocus,
  inputRef,
}: {
  questions: QuizQuestion[]
  answers: Record<string, string>
  onAnswer: (id: string, value: string) => void
  onFocus: (index: number) => void
  inputRef: (index: number, el: HTMLElement | null) => void
}) {
  const task1 = questions[0]
  const task2 = questions[1]
  if (!task1?.id || !task2?.id) return null

  return (
    <div className="space-y-10 rounded-xl border border-slate-200 bg-white px-4 py-6 text-slate-800 shadow-sm dark:border-border dark:bg-card dark:text-slate-100 sm:px-8">
      <h1 className="text-2xl font-bold uppercase tracking-wide text-[#1a237e] dark:text-indigo-200 sm:text-3xl">
        Academic Writing Practice Test 1
      </h1>
      <p className="text-sm text-slate-500">Cambridge IELTS 16 Academic</p>

      <section ref={(el) => inputRef(0, el)} className="scroll-mt-56 space-y-4">
        <h2 className="text-2xl font-bold uppercase tracking-wide text-[#1a237e] dark:text-indigo-200">
          Writing Task 1
        </h2>
        <p>You should spend about 20 minutes on this task.</p>
        <p>
          <strong>
            The charts below show the changes in ownership of electrical appliances and amount of time spent
            doing housework in households in one country between 1920 and 2019.
          </strong>
        </p>
        <p>Summarise the information by selecting and reporting the main features, and make comparisons where relevant.</p>
        <p>Write at least 150 words.</p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/ielts-academic/writing-ielts16/task1-test1.png"
          alt="Charts showing appliance ownership and housework time, 1920–2019"
          className="mx-auto w-full max-w-2xl border border-slate-200 bg-white object-contain"
        />
        <TaskBox
          value={answers[task1.id] ?? ""}
          minimum={150}
          onChange={(value) => onAnswer(task1.id!, value)}
          onFocus={() => onFocus(0)}
        />
      </section>

      <section
        ref={(el) => inputRef(1, el)}
        className="scroll-mt-56 space-y-4 border-t border-slate-200 pt-8 dark:border-border"
      >
        <h2 className="text-xl font-bold uppercase tracking-wide text-[#1a237e] dark:text-indigo-200">
          Writing Task 2
        </h2>
        <p>You should spend about 40 minutes on this task.</p>
        <p>Write about the following topic:</p>
        <p>
          <strong>
            In some countries, more and more people are becoming interested in finding out about the history of
            the house or building they live in.
          </strong>
        </p>
        <p>
          <strong>What are the reasons for this?</strong>
        </p>
        <p>
          <strong>How can people research this?</strong>
        </p>
        <p>
          Give reasons for your answer and include any relevant examples from your own knowledge or experience.
        </p>
        <p>Write at least 250 words.</p>
        <TaskBox
          value={answers[task2.id] ?? ""}
          minimum={250}
          onChange={(value) => onAnswer(task2.id!, value)}
          onFocus={() => onFocus(1)}
        />
      </section>
    </div>
  )
}
