"use client"

import { useState, type ReactNode } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { PaperBlank } from "@/components/ielts/listening-mock-sections"
import { cn } from "@/lib/utils"

type QuizQuestion = {
  id?: string
  prompt: string
  options: { id: string; text: string }[]
}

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

function Gap({
  number,
  value,
  onChange,
  onFocus,
  className,
}: {
  number: number
  value: string
  onChange: (value: string) => void
  onFocus?: () => void
  className?: string
}) {
  return (
    <PaperBlank
      number={number}
      showNumber={false}
      value={value}
      onChange={onChange}
      onFocus={onFocus}
      inputClassName={cn("w-36 sm:w-48", className)}
    />
  )
}

const BOOK_OPTIONS = [
  ["A", "Wildlife books"],
  ["B", "Romance books"],
  ["C", "Travel books"],
  ["D", "Historical novels"],
  ["E", "Science Fiction novels"],
  ["F", "Mystery books"],
] as const

export function isListeningMock3Quiz(title: string, questionCount: number) {
  return /listening\s*[—-]\s*mock test 3/i.test(title) && questionCount >= 40
}

export function listeningMock3Ids(questions: { id?: string }[]) {
  return questions.map((item) => item.id).filter(Boolean) as string[]
}

export function ListeningMock3Paper({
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
  inputRef: (index: number, el: HTMLDivElement | null) => void
}) {
  const [deposit, setDeposit] = useState("")

  const idAt = (index: number) => questions[index]?.id ?? ""
  const valueAt = (index: number) => answers[idAt(index)] ?? ""
  const setAt = (index: number, value: string) => {
    const id = idAt(index)
    if (id) onAnswer(id, value)
  }

  const pickedLetters = [5, 6, 7].map((index) => valueAt(index).trim().toLowerCase())

  function toggleLetter(letter: string) {
    const key = letter.toLowerCase()
    const existing = pickedLetters.indexOf(key)
    if (existing >= 0) {
      setAt(5 + existing, "")
      return
    }
    const empty = pickedLetters.findIndex((item) => !item)
    if (empty >= 0) setAt(5 + empty, key)
  }

  return (
    <div className="space-y-10 [&_*]:scroll-mt-56">
      <h2 className="text-2xl font-bold tracking-tight text-[#1e2a5a] sm:text-3xl dark:text-indigo-100">
        ACADEMIC LISTENING PRACTICE TEST 3
      </h2>

      <section className="space-y-4">
        <div className="space-y-1">
          <SectionTitle>SECTION 1 Questions 1 – 10</SectionTitle>
          <SubTitle>Questions 1 – 5</SubTitle>
          <Instruction>Complete the form below.</Instruction>
          <Instruction>
            Write <strong className="font-bold uppercase">NO MORE THAN ONE WORD OR A NUMBER</strong>{" "}
            for each answer.
          </Instruction>
        </div>

        <div className="mx-auto max-w-xl overflow-hidden border border-slate-800 bg-white text-[15px] text-slate-800 dark:border-slate-300 dark:bg-card dark:text-slate-100">
          <div className="border-b border-slate-800 px-4 py-3 text-center font-semibold tracking-wide dark:border-slate-300">
            <div>WESTLEY PUBLIC LIBRARY</div>
            <div>MEMBERSHIP APPLICATION FORM</div>
          </div>
          <div className="grid grid-cols-[9.5rem_1fr] bg-slate-300 text-sm font-semibold text-slate-800 dark:bg-slate-600 dark:text-white">
            <div className="px-3 py-1.5">Example</div>
            <div className="px-3 py-1.5">Answer</div>
          </div>
          <FormRow label="NAME" muted>
            Camden
          </FormRow>
          <FormRow label="FIRST NAME">Peter</FormRow>
          <FormRow label="ADDRESS">
            <div>Flat 5</div>
            <div className="flex flex-wrap items-center gap-2" ref={(el) => inputRef(0, el)}>
              <span>53 (1)</span>
              <Gap
                number={1}
                value={valueAt(0)}
                onChange={(value) => setAt(0, value)}
                onFocus={() => onFocus(0)}
              />
            </div>
            <div>Finsbury</div>
          </FormRow>
          <FormRow label="POSTCODE">
            <div ref={(el) => inputRef(1, el)} className="flex items-center gap-2">
              <span>(2)</span>
              <Gap
                number={2}
                value={valueAt(1)}
                onChange={(value) => setAt(1, value)}
                onFocus={() => onFocus(1)}
                className="w-28"
              />
            </div>
          </FormRow>
          <FormRow label="DATE OF BIRTH">
            <div ref={(el) => inputRef(2, el)} className="flex flex-wrap items-center gap-2">
              <span>8th July (3)</span>
              <Gap
                number={3}
                value={valueAt(2)}
                onChange={(value) => setAt(2, value)}
                onFocus={() => onFocus(2)}
                className="w-24"
              />
            </div>
          </FormRow>
          <FormRow label="HOME TEL">None</FormRow>
          <FormRow label="MOBILE TEL">
            <div ref={(el) => inputRef(3, el)} className="space-y-1">
              <div className="flex items-center gap-2">
                <span>(4)</span>
                <Gap
                  number={4}
                  value={valueAt(3)}
                  onChange={(value) => setAt(3, value)}
                  onFocus={() => onFocus(3)}
                  className="w-44 sm:w-56"
                />
              </div>
              <p className="text-xs italic text-slate-500">Note: Answer with no space.</p>
            </div>
          </FormRow>
          <FormRow label="PROOF OF RESIDENCE PROVIDED">
            <div ref={(el) => inputRef(4, el)} className="flex items-center gap-2">
              <span>(5)</span>
              <Gap
                number={5}
                value={valueAt(4)}
                onChange={(value) => setAt(4, value)}
                onFocus={() => onFocus(4)}
              />
            </div>
          </FormRow>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 6 – 8</SubTitle>
          <Instruction>
            Circle <strong>THREE</strong> letters <strong>A – F</strong>.
          </Instruction>
        </div>
        <p className="text-[15px] text-slate-800 dark:text-slate-100">
          What type of books does Peter like?
        </p>
        <ul className="space-y-1.5 text-[15px] text-slate-800 dark:text-slate-100">
          {BOOK_OPTIONS.map(([letter, label]) => {
            const on = pickedLetters.includes(letter.toLowerCase())
            return (
              <li key={letter}>
                <button
                  type="button"
                  onClick={() => toggleLetter(letter)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-md px-1 py-0.5 text-left hover:bg-slate-50 dark:hover:bg-muted",
                    on && "bg-sky-50 font-medium text-sky-800 dark:bg-sky-950/40 dark:text-sky-200",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex h-6 w-6 items-center justify-center rounded-full border text-xs font-semibold",
                      on ? "border-sky-600 bg-sky-600 text-white" : "border-slate-400",
                    )}
                  >
                    {letter}
                  </span>
                  {label}
                </button>
              </li>
            )
          })}
        </ul>
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-border dark:bg-card">
          {[5, 6, 7].map((index) => (
            <div key={index} ref={(el) => inputRef(index, el)} className="flex items-center gap-3">
              <span className="w-6 font-semibold text-slate-800 dark:text-slate-100">{index + 1}.</span>
              <Input
                value={valueAt(index)}
                onChange={(e) => setAt(index, e.target.value)}
                onFocus={() => onFocus(index)}
                aria-label={`Answer ${index + 1}`}
                className="h-9 w-24 border-slate-300 uppercase"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 9 and 10</SubTitle>
          <Instruction>
            Write{" "}
            <strong className="font-bold uppercase">NO MORE THAN THREE WORDS OR A NUMBER</strong> for
            each answer.
          </Instruction>
        </div>
        <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-[15px] dark:border-border dark:bg-card">
          <div ref={(el) => inputRef(8, el)} className="flex flex-wrap items-center gap-2">
            <span>9. How much does it cost to join the library?</span>
            <Gap
              number={9}
              value={valueAt(8)}
              onChange={(value) => setAt(8, value)}
              onFocus={() => onFocus(8)}
              className="w-32"
            />
          </div>
          <div ref={(el) => inputRef(9, el)} className="flex flex-wrap items-center gap-2">
            <span>10. How much does it cost to rent a DVD? $</span>
            <Gap
              number={10}
              value={valueAt(9)}
              onChange={(value) => setAt(9, value)}
              onFocus={() => onFocus(9)}
              className="w-16"
            />
            <span>with $</span>
            <Input
              value={deposit}
              onChange={(e) => setDeposit(e.target.value)}
              aria-label="DVD deposit"
              className="h-8 w-16 rounded-none border-0 border-b border-slate-800 bg-transparent px-1 shadow-none focus-visible:ring-0 dark:border-slate-200"
            />
            <span>deposit</span>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SectionTitle>SECTION 2 Questions 11 – 20</SectionTitle>
          <SubTitle>Questions 11 – 14</SubTitle>
          <Instruction>List FOUR reasons given for people needing blood transfusions.</Instruction>
          <Instruction>
            Write{" "}
            <strong className="font-bold uppercase">NO MORE THAN THREE WORDS OR A NUMBER</strong> for
            each answer.
          </Instruction>
        </div>
        <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-border dark:bg-card">
          {[10, 11, 12, 13].map((index) => (
            <div key={index} ref={(el) => inputRef(index, el)} className="flex items-center gap-3">
              <span className="w-8 font-semibold">{index + 1}.</span>
              <Input
                value={valueAt(index)}
                onChange={(e) => setAt(index, e.target.value)}
                onFocus={() => onFocus(index)}
                aria-label={`Answer ${index + 1}`}
                className="h-9 max-w-md border-slate-300"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 15 – 20</SubTitle>
          <Instruction>Complete the 2 sets of notes below.</Instruction>
          <Instruction>
            Write{" "}
            <strong className="font-bold uppercase">NO MORE THAN THREE WORDS OR A NUMBER</strong> for
            each answer.
          </Instruction>
        </div>
        <div className="space-y-1">
          <p className="text-base font-bold text-[#1e2a5a] dark:text-indigo-200">Blood</p>
          <p className="font-semibold text-[#1e2a5a] dark:text-indigo-200">Types of Blood O, A, B + AB</p>
          <p className="text-sm underline">Component Parts</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[28rem] border-collapse text-[15px]">
            <thead>
              <tr>
                <th className="border border-slate-800 px-3 py-1.5 text-left font-semibold dark:border-slate-300">
                  PART
                </th>
                <th className="border border-slate-800 px-3 py-1.5 text-left font-semibold dark:border-slate-300">
                  USED FOR
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">red blood cells</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(14, el)} className="inline-flex items-center gap-2">
                    (15)
                    <Gap
                      number={15}
                      value={valueAt(14)}
                      onChange={(value) => setAt(14, value)}
                      onFocus={() => onFocus(14)}
                    />
                    to cells
                  </span>
                </td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">white blood cells</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(15, el)} className="inline-flex flex-wrap items-center gap-2">
                    help patients&apos; (16)
                    <Gap
                      number={16}
                      value={valueAt(15)}
                      onChange={(value) => setAt(15, value)}
                      onFocus={() => onFocus(15)}
                    />
                  </span>
                </td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">platelets</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">blood clotting</td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">plasma</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(16, el)} className="inline-flex flex-wrap items-center gap-2">
                    (17)
                    <Gap
                      number={17}
                      value={valueAt(16)}
                      onChange={(value) => setAt(16, value)}
                      onFocus={() => onFocus(16)}
                      className="w-28"
                    />
                    the other blood parts
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="max-w-xl space-y-2 border border-slate-800 p-4 text-[15px] dark:border-slate-300">
          <p className="text-center font-semibold underline">GIVING BLOOD</p>
          <p>
            <span className="inline-block w-16 font-semibold">DAYS</span>
            Wednesday + next 2 days
          </p>
          <p className="flex flex-wrap items-center gap-2">
            <span className="inline-block w-16 font-semibold">WHERE</span>
            <span ref={(el) => inputRef(17, el)} className="inline-flex flex-wrap items-center gap-2">
              Westley General Hospital, (18)
              <Gap
                number={18}
                value={valueAt(17)}
                onChange={(value) => setAt(17, value)}
                onFocus={() => onFocus(17)}
              />
              Department
            </span>
          </p>
          <p className="flex flex-wrap items-center gap-2">
            <span className="inline-block w-16 font-semibold">WHEN</span>
            <span ref={(el) => inputRef(18, el)} className="inline-flex items-center gap-2">
              Between 9.00am and (19)
              <Gap
                number={19}
                value={valueAt(18)}
                onChange={(value) => setAt(18, value)}
                onFocus={() => onFocus(18)}
                className="w-24"
              />
            </span>
          </p>
          <div className="flex gap-2">
            <span className="inline-block w-16 font-semibold">MUST</span>
            <div>
              <p>be healthy</p>
              <p ref={(el) => inputRef(19, el)} className="flex flex-wrap items-center gap-2">
                be (20)
                <Gap
                  number={20}
                  value={valueAt(19)}
                  onChange={(value) => setAt(19, value)}
                  onFocus={() => onFocus(19)}
                  className="w-16"
                />
                or over
              </p>
              <p>weigh more than 110 pounds</p>
              <p>have had no tattoos this year</p>
              <p>not have donated blood within past 56 days</p>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SectionTitle>SECTION 3 Questions 21 – 30</SectionTitle>
          <SubTitle>Questions 21 – 27</SubTitle>
          <Instruction>Complete the notes below.</Instruction>
          <Instruction>
            Write{" "}
            <strong className="font-bold uppercase">NO MORE THAN THREE WORDS OR A NUMBER</strong> for
            each answer.
          </Instruction>
        </div>
        <div className="max-w-3xl space-y-3 overflow-x-auto border border-slate-800 p-4 text-[15px] leading-7 dark:border-slate-300">
          <p className="font-bold">Computer Labs</p>
          <p>
            The 4 labs below can be used by undergraduates. Other computer labs can only be used by
            postgraduates and{" "}
            <span ref={(el) => inputRef(20, el)}>
              (21){" "}
              <Gap
                number={21}
                value={valueAt(20)}
                onChange={(value) => setAt(20, value)}
                onFocus={() => onFocus(20)}
              />
            </span>
          </p>
          <div className="grid grid-cols-[9rem_1fr_1.3fr] items-center gap-y-1">
            <span className="font-semibold underline">Lab Locations</span>
            <span>Wimborne</span>
            <span>Johnson Building</span>
            <span />
            <span>Franklin</span>
            <span>Computer Sciences Building</span>
            <span />
            <span>Salisbury</span>
            <span ref={(el) => inputRef(21, el)}>
              (22){" "}
              <Gap
                number={22}
                value={valueAt(21)}
                onChange={(value) => setAt(21, value)}
                onFocus={() => onFocus(21)}
              />
            </span>
            <span />
            <span>Court</span>
            <span>Johnson Building</span>
          </div>
          <p className="font-semibold underline">Reservations</p>
          <p>
            <span ref={(el) => inputRef(22, el)}>
              (23){" "}
              <Gap
                number={23}
                value={valueAt(22)}
                onChange={(value) => setAt(22, value)}
                onFocus={() => onFocus(22)}
                className="w-28"
              />
            </span>{" "}
            a day unless computers are free
          </p>
          <p>
            Write reservation in book{" "}
            <span ref={(el) => inputRef(23, el)}>
              (24){" "}
              <Gap
                number={24}
                value={valueAt(23)}
                onChange={(value) => setAt(23, value)}
                onFocus={() => onFocus(23)}
                className="w-28"
              />
            </span>
          </p>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            (Penalty for erasing someone else&apos;s reservation – 1 year ban)
          </p>
          <p>
            <span className="font-semibold underline">User Name</span> jamessmith2
          </p>
          <p>
            <span className="font-semibold underline">Password</span>{" "}
            <span ref={(el) => inputRef(24, el)}>
              (25){" "}
              <Gap
                number={25}
                value={valueAt(24)}
                onChange={(value) => setAt(24, value)}
                onFocus={() => onFocus(24)}
              />
            </span>
          </p>
          <p className="font-semibold underline">Printing</p>
          <p>
            Pick up print outs from{" "}
            <span ref={(el) => inputRef(25, el)}>
              (26){" "}
              <Gap
                number={26}
                value={valueAt(25)}
                onChange={(value) => setAt(25, value)}
                onFocus={() => onFocus(25)}
                className="w-28"
              />
            </span>{" "}
            in Franklin
          </p>
          <p>
            Costs{" "}
            <span ref={(el) => inputRef(26, el)}>
              (27){" "}
              <Gap
                number={27}
                value={valueAt(26)}
                onChange={(value) => setAt(26, value)}
                onFocus={() => onFocus(26)}
                className="w-28"
              />
            </span>
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 28 – 30</SubTitle>
          <Instruction>Choose the correct letters A – C.</Instruction>
        </div>
        {[
          {
            index: 27,
            number: 28,
            prompt: "The introductory computer course that James decides to take is...",
          },
          {
            index: 28,
            number: 29,
            prompt: "The computer laboratory for James' introductory computer course is in...",
          },
          {
            index: 29,
            number: 30,
            prompt: "James will take his introductory computer course...",
          },
        ].map((item) => {
          const question = questions[item.index]
          const qid = question?.id ?? ""
          return (
            <div key={item.number} ref={(el) => inputRef(item.index, el)} className="space-y-3">
              <p className="text-[15px] text-slate-800 dark:text-slate-100">
                <span className="font-semibold">{item.number}.</span> {item.prompt}
              </p>
              <RadioGroup
                value={qid ? answers[qid] || undefined : undefined}
                onValueChange={(value) => {
                  onFocus(item.index)
                  if (qid) onAnswer(qid, value)
                }}
                className="space-y-2"
              >
                {(question?.options ?? []).map((opt, optIndex) => (
                  <div
                    key={opt.id}
                    className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 shadow-sm dark:border-border dark:bg-card"
                  >
                    <RadioGroupItem
                      value={opt.id}
                      id={`${qid}-${opt.id}`}
                      className="mt-0.5 border-slate-400"
                    />
                    <Label
                      htmlFor={`${qid}-${opt.id}`}
                      className="flex-1 cursor-pointer font-normal leading-relaxed"
                    >
                      <span className="mr-1.5 font-semibold">{String.fromCharCode(65 + optIndex)}</span>
                      {opt.text}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          )
        })}
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SectionTitle>SECTION 4 Questions 31 – 40</SectionTitle>
          <SubTitle>Questions 31 – 35</SubTitle>
          <Instruction>Complete the notes below.</Instruction>
          <Instruction>
            Write{" "}
            <strong className="font-bold uppercase">NO MORE THAN THREE WORDS OR A NUMBER</strong> for
            each answer.
          </Instruction>
        </div>
        <div className="max-w-3xl space-y-3 border border-slate-800 p-4 text-[15px] leading-7 dark:border-slate-300">
          <p className="font-bold">The Shinkansen or Bullet Train</p>
          <p>
            <span className="mr-3 font-semibold">Safety</span>
            No deaths (bar 1 from passenger misadventure) since its launch in{" "}
            <span ref={(el) => inputRef(30, el)}>
              (31){" "}
              <Gap
                number={31}
                value={valueAt(30)}
                onChange={(value) => setAt(30, value)}
                onFocus={() => onFocus(30)}
                className="w-24"
              />
            </span>
            .
          </p>
          <p>
            <span className="mr-3 font-semibold">Speed</span>
            Holds world train record for{" "}
            <span ref={(el) => inputRef(31, el)}>
              (32){" "}
              <Gap
                number={32}
                value={valueAt(31)}
                onChange={(value) => setAt(31, value)}
                onFocus={() => onFocus(31)}
              />
            </span>{" "}
            of 261.8 kph. 500 series Nozomi&apos;s fastest speed is 300kph.
          </p>
          <p>
            <span className="mr-3 font-semibold">Punctuality</span>
            Punctual to within the second. All bullet trains for 1 year were a total of{" "}
            <span ref={(el) => inputRef(32, el)}>
              (33){" "}
              <Gap
                number={33}
                value={valueAt(32)}
                onChange={(value) => setAt(32, value)}
                onFocus={() => onFocus(32)}
                className="w-32"
              />
            </span>{" "}
            late.
          </p>
          <p>
            <span className="mr-3 font-semibold">History</span>
            First used on Tokyo to Osaka route. Old models have now been retired. 300, 500 and 700
            are recent models.
          </p>
          <p>
            <span className="mr-3 font-semibold">Services</span>
            Nozomi trains stop at the{" "}
            <span ref={(el) => inputRef(33, el)}>
              (34){" "}
              <Gap
                number={34}
                value={valueAt(33)}
                onChange={(value) => setAt(33, value)}
                onFocus={() => onFocus(33)}
              />
            </span>
            . Hikari stop more frequently. Kodama trains stop at{" "}
            <span ref={(el) => inputRef(34, el)}>
              (35){" "}
              <Gap
                number={35}
                value={valueAt(34)}
                onChange={(value) => setAt(34, value)}
                onFocus={() => onFocus(34)}
              />
            </span>
            .
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 36 – 40</SubTitle>
          <Instruction>Complete the sentences below.</Instruction>
          <Instruction>
            Write <strong className="font-bold uppercase">NO MORE THAN 3 WORDS</strong> for each
            answer.
          </Instruction>
        </div>
        <ol className="list-none space-y-4 rounded-xl border border-slate-200 bg-white p-4 text-[15px] leading-7 dark:border-border dark:bg-card">
          <li ref={(el) => inputRef(35, el)}>
            36. French TGV locomotives pull the TGV trains from both ends using a{" "}
            <Gap
              number={36}
              value={valueAt(35)}
              onChange={(value) => setAt(35, value)}
              onFocus={() => onFocus(35)}
              className="w-56 sm:w-72"
            />
            .
          </li>
          <li ref={(el) => inputRef(36, el)}>
            37. Japanese ground is unsuitable for the TGV type of train because it is{" "}
            <Gap
              number={37}
              value={valueAt(36)}
              onChange={(value) => setAt(36, value)}
              onFocus={() => onFocus(36)}
              className="w-28"
            />{" "}
            and the tracks frequently curve horizontally and vertically.
          </li>
          <li ref={(el) => inputRef(37, el)}>
            38. An extra advantage of the Japanese electric car system is that it can act as a{" "}
            <Gap
              number={38}
              value={valueAt(37)}
              onChange={(value) => setAt(37, value)}
              onFocus={() => onFocus(37)}
              className="w-28"
            />
            .
          </li>
          <li ref={(el) => inputRef(38, el)}>
            39. Even after the power supply is cut off in the electric car system, electricity is
            still produced by{" "}
            <Gap
              number={39}
              value={valueAt(38)}
              onChange={(value) => setAt(38, value)}
              onFocus={() => onFocus(38)}
            />
            .
          </li>
          <li ref={(el) => inputRef(39, el)}>
            40. Huge improvements in power, operability and safety administration have been made
            possible by advances in{" "}
            <Gap
              number={40}
              value={valueAt(39)}
              onChange={(value) => setAt(39, value)}
              onFocus={() => onFocus(39)}
              className="w-56 sm:w-72"
            />
            .
          </li>
        </ol>
      </section>
    </div>
  )
}

function FormRow({
  label,
  children,
  muted = false,
}: {
  label: string
  children: ReactNode
  muted?: boolean
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-[9.5rem_1fr] border-t border-slate-300 dark:border-border",
        muted && "bg-slate-100 dark:bg-muted/40",
      )}
    >
      <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
        {label}
      </div>
      <div className="px-3 py-2">{children}</div>
    </div>
  )
}
