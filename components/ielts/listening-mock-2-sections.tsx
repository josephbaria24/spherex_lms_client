"use client"

import type { ReactNode } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { PaperBlank } from "@/components/ielts/listening-mock-sections"

function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-lg font-bold tracking-tight text-[#1e2a5a] sm:text-xl dark:text-indigo-200">
      {children}
    </h3>
  )
}

function SubTitle({ children }: { children: ReactNode }) {
  return <h4 className="text-base font-bold text-[#1e2a5a] dark:text-indigo-200">{children}</h4>
}

function Instruction({ children }: { children: ReactNode }) {
  return <p className="text-[15px] leading-7 text-slate-700 dark:text-slate-200">{children}</p>
}

function PaperImage({ src, alt }: { src: string; alt: string }) {
  return (
    <img
      src={src}
      alt={alt}
      className="mx-auto w-full max-w-2xl rounded-md border border-slate-200 bg-white object-contain dark:border-border"
    />
  )
}

type McQuestion = {
  id: string
  number: number
  prompt: string
  options: { id: string; text: string }[]
  value: string
}

/** Section 1 Q1–6 with worked example */
export function ListeningMock2Section1Mc({
  questions,
  onChange,
  onFocus,
}: {
  questions: McQuestion[]
  onChange: (questionId: string, value: string) => void
  onFocus?: (questionId: string) => void
}) {
  return (
    <section className="space-y-5">
      <div className="space-y-1">
        <SectionTitle>SECTION 1 Questions 1 – 10</SectionTitle>
        <SubTitle>Questions 1 – 6</SubTitle>
        <Instruction>
          Circle the correct letters <strong>A – C</strong>.
        </Instruction>
      </div>

      <div className="overflow-hidden rounded-md border border-slate-800 bg-white dark:border-slate-300 dark:bg-card">
        <PaperImage
          src="/media/ielts/listening-mock-2-q1-example.png"
          alt="Example: Mr. Griffin is coming for a business trip"
        />
      </div>

      {questions.map((q) => (
        <div key={q.id} className="space-y-3">
          <p className="text-[15px] text-slate-800 dark:text-slate-100">
            <span className="font-semibold">{q.number}.</span> {q.prompt}
          </p>
          <RadioGroup
            value={q.value || undefined}
            onValueChange={(v) => {
              onFocus?.(q.id)
              onChange(q.id, v)
            }}
            className="space-y-2"
          >
            {q.options.map((opt, i) => {
              const letter = String.fromCharCode(65 + i)
              return (
                <div
                  key={opt.id}
                  className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 shadow-sm dark:border-border dark:bg-card"
                >
                  <RadioGroupItem
                    value={opt.id}
                    id={`${q.id}-${opt.id}`}
                    className="mt-0.5 border-slate-400"
                  />
                  <Label
                    htmlFor={`${q.id}-${opt.id}`}
                    className="flex-1 cursor-pointer font-normal leading-relaxed text-slate-800 dark:text-slate-100"
                  >
                    <span className="mr-1.5 font-semibold">{letter}</span>
                    {opt.text}
                  </Label>
                </div>
              )
            })}
          </RadioGroup>
        </div>
      ))}
    </section>
  )
}

/** Questions 7–10 short answers */
export function ListeningMock2Q7to10({
  values,
  onChange,
  onFocusBlank,
}: {
  values: [string, string, string, string]
  onChange: (index: 0 | 1 | 2 | 3, value: string) => void
  onFocusBlank?: (index: 0 | 1 | 2 | 3) => void
}) {
  const items: Array<{
    n: number
    prompt: string
    index: 0 | 1 | 2 | 3
    prefix?: string
  }> = [
    {
      n: 7,
      prompt: "What number room will Mr. Griffin be in at the Sunrise Hotel?",
      index: 0,
    },
    {
      n: 8,
      prompt: "How much will Mr. Griffin pay per night at the Sunrise Hotel?",
      index: 1,
      prefix: "$",
    },
    {
      n: 9,
      prompt: "Who will take Mr. Griffin's food to his room?",
      index: 2,
    },
    {
      n: 10,
      prompt: "How much will Mr. Griffin pay for his food?",
      index: 3,
      prefix: "$",
    },
  ]

  return (
    <section className="space-y-5">
      <div className="space-y-1">
        <SubTitle>Questions 7 – 10</SubTitle>
        <Instruction>
          Write{" "}
          <strong className="font-bold uppercase">NO MORE THAN THREE WORDS OR A NUMBER</strong> for
          each answer.
        </Instruction>
      </div>
      {items.map((item) => (
        <div key={item.n} className="space-y-2">
          <p className="text-[15px] text-slate-800 dark:text-slate-100">
            <span className="font-semibold">{item.n}.</span> {item.prompt}
          </p>
          <div className="rounded-xl border border-slate-200 bg-white px-4 py-4 dark:border-border dark:bg-card">
            <div className="flex flex-wrap items-center gap-2">
              {item.prefix ? (
                <span className="text-[15px] font-medium text-slate-700 dark:text-slate-200">
                  {item.prefix}
                </span>
              ) : null}
              <Input
                value={values[item.index]}
                onChange={(e) => onChange(item.index, e.target.value)}
                onFocus={() => onFocusBlank?.(item.index)}
                aria-label={`Answer ${item.n}`}
                className="h-9 w-40 border-slate-300 sm:w-52"
              />
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

/** Questions 11–15 photofit descriptions */
export function ListeningMock2Q11to15({
  values,
  onChange,
  onFocusBlank,
}: {
  values: [string, string, string, string, string]
  onChange: (index: 0 | 1 | 2 | 3 | 4, value: string) => void
  onFocusBlank?: (index: 0 | 1 | 2 | 3 | 4) => void
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <SectionTitle>SECTION 2 Questions 11 – 20</SectionTitle>
        <SubTitle>Questions 11 – 15</SubTitle>
        <Instruction>Complete the descriptions below.</Instruction>
        <Instruction>
          Below are descriptions that Police have released for the two men wanted in connection with
          the robbery at the local jewellery store, Nicholls.
        </Instruction>
      </div>

      <PaperImage
        src="/media/ielts/listening-mock-2-q11-15.png"
        alt="Photofit description form for Man 1 and Man 2"
      />

      <div className="grid gap-3 sm:grid-cols-2">
        {(
          [
            [0, 11, "Man 1 — Height"],
            [1, 12, "Man 1 — Clothing"],
            [2, 13, "Man 2 — Build"],
            [3, 14, "Man 2 — Face"],
            [4, 15, "Man 2 — Age"],
          ] as const
        ).map(([index, n, label]) => (
          <label key={n} className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 dark:border-border dark:bg-card">
            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              ({n}) {label}
            </span>
            <Input
              value={values[index]}
              onChange={(e) => onChange(index, e.target.value)}
              onFocus={() => onFocusBlank?.(index)}
              aria-label={`Answer ${n}`}
              className="h-9 border-slate-300"
            />
          </label>
        ))}
      </div>
    </section>
  )
}

/** Questions 16–20 sentence completion */
export function ListeningMock2Q16to20({
  values,
  onChange,
  onFocusBlank,
}: {
  values: [string, string, string, string, string]
  onChange: (index: 0 | 1 | 2 | 3 | 4, value: string) => void
  onFocusBlank?: (index: 0 | 1 | 2 | 3 | 4) => void
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <SubTitle>Questions 16 – 20</SubTitle>
        <Instruction>Complete the sentences below.</Instruction>
        <Instruction>
          Write <strong className="font-bold uppercase">NO MORE THAN 3 WORDS</strong> for each
          answer.
        </Instruction>
      </div>

      <ul className="space-y-4 text-[15px] leading-7 text-slate-800 dark:text-slate-100">
        <li>
          CompTec blamed the job losses on reduced sales and{" "}
          <PaperBlank
            number={16}
            value={values[0]}
            onChange={(v) => onChange(0, v)}
            onFocus={() => onFocusBlank?.(0)}
            inputClassName="w-40 sm:w-52"
          />
          .
        </li>
        <li>
          The airport route expansion will result in a{" "}
          <PaperBlank
            number={17}
            value={values[1]}
            onChange={(v) => onChange(1, v)}
            onFocus={() => onFocusBlank?.(1)}
            inputClassName="w-40 sm:w-52"
          />{" "}
          of new jobs.
        </li>
        <li>
          The Oakley Woods development project was opposed by local residents and local{" "}
          <PaperBlank
            number={18}
            value={values[2]}
            onChange={(v) => onChange(2, v)}
            onFocus={() => onFocusBlank?.(2)}
            inputClassName="w-40 sm:w-52"
          />
          . George Finchly, the Westley{" "}
          <PaperBlank
            number={19}
            value={values[3]}
            onChange={(v) => onChange(3, v)}
            onFocus={() => onFocusBlank?.(3)}
            inputClassName="w-28 sm:w-36"
          />
          , gave the news to the media.
        </li>
        <li>
          East Moors CC will play their final on Sunday{" "}
          <PaperBlank
            number={20}
            value={values[4]}
            onChange={(v) => onChange(4, v)}
            onFocus={() => onFocusBlank?.(4)}
            inputClassName="w-16 sm:w-20"
          />
          th August.
        </li>
      </ul>
    </section>
  )
}

/** Questions 21–26 admission tutor notes */
export function ListeningMock2Q21to26({
  values,
  onChange,
  onFocusBlank,
}: {
  values: [string, string, string, string, string, string]
  onChange: (index: 0 | 1 | 2 | 3 | 4 | 5, value: string) => void
  onFocusBlank?: (index: 0 | 1 | 2 | 3 | 4 | 5) => void
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <SectionTitle>SECTION 3 Questions 21 – 30</SectionTitle>
        <SubTitle>Questions 21 – 26</SubTitle>
        <Instruction>Complete the admission tutor&apos;s notes below.</Instruction>
        <Instruction>
          Write <strong className="font-bold uppercase">NO MORE THAN THREE WORDS</strong> for each
          answer.
        </Instruction>
      </div>

      <PaperImage
        src="/media/ielts/listening-mock-2-q21-26.png"
        alt="Admission tutor's notes form"
      />

      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-border dark:bg-card">
        <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          Student&apos;s Name: Robert Johnson
        </p>
        <div className="space-y-3 text-[15px] text-slate-800 dark:text-slate-100">
          <p>
            Subject to study:{" "}
            <PaperBlank
              number={21}
              value={values[0]}
              onChange={(v) => onChange(0, v)}
              onFocus={() => onFocusBlank?.(0)}
              inputClassName="w-44 sm:w-56"
            />
          </p>
          <p>
            At school, good at mathematics and{" "}
            <PaperBlank
              number={22}
              value={values[1]}
              onChange={(v) => onChange(1, v)}
              onFocus={() => onFocusBlank?.(1)}
              inputClassName="w-36 sm:w-44"
            />
          </p>
          <p>
            Jobs during Gap Year:{" "}
            <PaperBlank
              number={23}
              value={values[2]}
              onChange={(v) => onChange(2, v)}
              onFocus={() => onFocusBlank?.(2)}
              inputClassName="w-44 sm:w-56"
            />
            ; pub work;{" "}
            <PaperBlank
              number={24}
              value={values[3]}
              onChange={(v) => onChange(3, v)}
              onFocus={() => onFocusBlank?.(3)}
              inputClassName="w-36 sm:w-44"
            />
            ; building site
          </p>
          <p>
            Department has{" "}
            <PaperBlank
              number={25}
              value={values[4]}
              onChange={(v) => onChange(4, v)}
              onFocus={() => onFocusBlank?.(4)}
              inputClassName="w-44 sm:w-56"
            />
          </p>
          <p>
            Near Snowdonia for{" "}
            <PaperBlank
              number={26}
              value={values[5]}
              onChange={(v) => onChange(5, v)}
              onFocus={() => onFocusBlank?.(5)}
              inputClassName="w-40 sm:w-52"
            />
          </p>
        </div>
      </div>
    </section>
  )
}

/** Questions 27–30 Robert's notes */
export function ListeningMock2Q27to30({
  values,
  onChange,
  onFocusBlank,
}: {
  values: [string, string, string, string]
  onChange: (index: 0 | 1 | 2 | 3, value: string) => void
  onFocusBlank?: (index: 0 | 1 | 2 | 3) => void
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <SubTitle>Questions 27 – 30</SubTitle>
        <Instruction>Complete Robert&apos;s notes below.</Instruction>
        <Instruction>
          Write <strong className="font-bold uppercase">NO MORE THAN THREE WORDS</strong> for each
          answer.
        </Instruction>
      </div>

      <PaperImage
        src="/media/ielts/listening-mock-2-q27-30.png"
        alt="Robert Johnson's course notes"
      />

      <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 text-[15px] dark:border-border dark:bg-card">
        <p>
          Type of Course:{" "}
          <PaperBlank
            number={27}
            value={values[0]}
            onChange={(v) => onChange(0, v)}
            onFocus={() => onFocusBlank?.(0)}
            inputClassName="w-36 sm:w-44"
          />{" "}
          (3rd year in industry)
        </p>
        <p>
          Year 2:{" "}
          <PaperBlank
            number={28}
            value={values[1]}
            onChange={(v) => onChange(1, v)}
            onFocus={() => onFocusBlank?.(1)}
            inputClassName="w-16 sm:w-20"
          />{" "}
          exams
        </p>
        <p>
          Dissertation of{" "}
          <PaperBlank
            number={29}
            value={values[2]}
            onChange={(v) => onChange(2, v)}
            onFocus={() => onFocusBlank?.(2)}
            inputClassName="w-28 sm:w-36"
          />{" "}
          words minimum
        </p>
        <p>
          8 final exams during{" "}
          <PaperBlank
            number={30}
            value={values[3]}
            onChange={(v) => onChange(3, v)}
            onFocus={() => onFocusBlank?.(3)}
            inputClassName="w-28 sm:w-36"
          />
        </p>
      </div>
    </section>
  )
}

/** Questions 31–33 sentence completion */
export function ListeningMock2Q31to33({
  values,
  onChange,
  onFocusBlank,
}: {
  values: [string, string, string]
  onChange: (index: 0 | 1 | 2, value: string) => void
  onFocusBlank?: (index: 0 | 1 | 2) => void
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <SectionTitle>SECTION 4 Questions 31 – 40</SectionTitle>
        <SubTitle>Questions 31 – 33</SubTitle>
        <Instruction>Complete the sentences below.</Instruction>
        <Instruction>
          Write <strong className="font-bold uppercase">NO MORE THAN 3 WORDS</strong> for each
          answer.
        </Instruction>
      </div>

      <ul className="space-y-4 text-[15px] leading-7 text-slate-800 dark:text-slate-100">
        <li>
          The lecture will be useful for any students who are writing{" "}
          <PaperBlank
            number={31}
            value={values[0]}
            onChange={(v) => onChange(0, v)}
            onFocus={() => onFocusBlank?.(0)}
            inputClassName="w-52 sm:w-64"
          />
        </li>
        <li>
          Modernized countries are described by the speaker as now being{" "}
          <PaperBlank
            number={32}
            value={values[1]}
            onChange={(v) => onChange(1, v)}
            onFocus={() => onFocusBlank?.(1)}
            inputClassName="w-44 sm:w-56"
          />
        </li>
        <li>
          The size of a sample depends on the{" "}
          <PaperBlank
            number={33}
            value={values[2]}
            onChange={(v) => onChange(2, v)}
            onFocus={() => onFocusBlank?.(2)}
            inputClassName="w-44 sm:w-56"
          />{" "}
          required.
        </li>
      </ul>
    </section>
  )
}

/** Questions 34–40 survey notes */
export function ListeningMock2Q34to40({
  values,
  onChange,
  onFocusBlank,
}: {
  values: [string, string, string, string, string, string, string]
  onChange: (index: 0 | 1 | 2 | 3 | 4 | 5 | 6, value: string) => void
  onFocusBlank?: (index: 0 | 1 | 2 | 3 | 4 | 5 | 6) => void
}) {
  return (
    <section className="space-y-4">
      <div className="space-y-1">
        <SubTitle>Questions 34 – 40</SubTitle>
        <Instruction>Complete the notes below.</Instruction>
        <Instruction>
          Write <strong className="font-bold uppercase">NO MORE THAN THREE WORDS</strong> for each
          answer.
        </Instruction>
      </div>

      <PaperImage src="/media/ielts/listening-mock-2-q34-40.png" alt="Survey notes completion" />

      <div className="overflow-x-auto">
        <table className="w-full min-w-[36rem] border-collapse text-[15px]">
          <thead>
            <tr className="bg-slate-100 dark:bg-muted">
              <th className="border border-slate-300 px-3 py-2 text-left font-semibold dark:border-border">
                Type
              </th>
              <th className="border border-slate-300 px-3 py-2 text-left font-semibold dark:border-border">
                Advantages
              </th>
              <th className="border border-slate-300 px-3 py-2 text-left font-semibold dark:border-border">
                Disadvantages
              </th>
            </tr>
          </thead>
          <tbody className="text-slate-800 dark:text-slate-100">
            <tr>
              <td className="border border-slate-300 px-3 py-3 font-medium dark:border-border">
                Mail
              </td>
              <td className="border border-slate-300 px-3 py-3 dark:border-border">
                <PaperBlank
                  number={34}
                  value={values[0]}
                  onChange={(v) => onChange(0, v)}
                  onFocus={() => onFocusBlank?.(0)}
                  inputClassName="w-36 sm:w-44"
                />
                <div className="mt-1 text-sm text-slate-500">Good for particular groups</div>
              </td>
              <td className="border border-slate-300 px-3 py-3 dark:border-border">
                Not good for decent response rate
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-3 py-3 font-medium dark:border-border">
                Telephone
              </td>
              <td className="border border-slate-300 px-3 py-3 dark:border-border">
                Good for when time and survey length are limited
              </td>
              <td className="border border-slate-300 px-3 py-3 dark:border-border">
                <PaperBlank
                  number={35}
                  value={values[1]}
                  onChange={(v) => onChange(1, v)}
                  onFocus={() => onFocusBlank?.(1)}
                  inputClassName="w-36 sm:w-44"
                />
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-3 py-3 font-medium dark:border-border">
                In-Person
              </td>
              <td className="border border-slate-300 px-3 py-3 dark:border-border">
                Good for collecting complex information
              </td>
              <td className="border border-slate-300 px-3 py-3 dark:border-border">
                Can mean lots of{" "}
                <PaperBlank
                  number={36}
                  value={values[2]}
                  onChange={(v) => onChange(2, v)}
                  onFocus={() => onFocusBlank?.(2)}
                  inputClassName="w-32 sm:w-40"
                />
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-3 py-3 font-medium dark:border-border">
                Street Interview
              </td>
              <td className="border border-slate-300 px-3 py-3 dark:border-border">
                <PaperBlank
                  number={37}
                  value={values[3]}
                  onChange={(v) => onChange(3, v)}
                  onFocus={() => onFocusBlank?.(3)}
                  inputClassName="w-28 sm:w-36"
                />
              </td>
              <td className="border border-slate-300 px-3 py-3 dark:border-border">
                Not scientific sampling
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="space-y-3 text-[15px] text-slate-800 dark:text-slate-100">
        <p>
          Questions can be open-ended or{" "}
          <PaperBlank
            number={38}
            value={values[4]}
            onChange={(v) => onChange(4, v)}
            onFocus={() => onFocusBlank?.(4)}
            inputClassName="w-28 sm:w-36"
          />
        </p>
        <p>
          Survey can be{" "}
          <PaperBlank
            number={39}
            value={values[5]}
            onChange={(v) => onChange(5, v)}
            onFocus={() => onFocusBlank?.(5)}
            inputClassName="w-36 sm:w-44"
          />{" "}
          — interviewees can be questioned on 2 or more occasions
        </p>
        <p>
          Results should be in{" "}
          <PaperBlank
            number={40}
            value={values[6]}
            onChange={(v) => onChange(6, v)}
            onFocus={() => onFocusBlank?.(6)}
            inputClassName="w-52 sm:w-64"
          />
        </p>
      </div>
    </section>
  )
}

/** Strip section headers / numbers from stored MC prompts for paper display */
export function cleanListeningMock2McPrompt(prompt: string, number: number) {
  return prompt
    .replace(/^SECTION 1[^\n]*\n+/i, "")
    .replace(/^Questions 1\s*[–-]\s*6[\s\S]*?A\s*[–-]\s*C\.?\s*/i, "")
    .replace(new RegExp(`^${number}\\.\\s*`), "")
    .trim()
}

export function listeningMock2Ids(questions: { id?: string }[]) {
  const id = (i: number) => questions[i]?.id
  return {
    mcIds: [0, 1, 2, 3, 4, 5].map(id).filter(Boolean) as string[],
    q7Ids: [6, 7, 8, 9].map(id).filter(Boolean) as string[],
    q11Ids: [10, 11, 12, 13, 14].map(id).filter(Boolean) as string[],
    q16Ids: [15, 16, 17, 18, 19].map(id).filter(Boolean) as string[],
    q21Ids: [20, 21, 22, 23, 24, 25].map(id).filter(Boolean) as string[],
    q27Ids: [26, 27, 28, 29].map(id).filter(Boolean) as string[],
    q31Ids: [30, 31, 32].map(id).filter(Boolean) as string[],
    q34Ids: [33, 34, 35, 36, 37, 38, 39].map(id).filter(Boolean) as string[],
  }
}

export function isListeningMock2Quiz(title: string, questionCount: number) {
  return /listening\s*[—-]\s*mock test 2/i.test(title) && questionCount >= 40
}
