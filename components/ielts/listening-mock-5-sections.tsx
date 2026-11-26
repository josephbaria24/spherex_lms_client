"use client"

import type { ReactNode } from "react"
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

const BRIDGE_FACTS = [
  ["A", "There are no more trams crossing the bridge."],
  ["B", "There are eight traffic lanes on the bridge."],
  ["C", "Trains still cross the bridge."],
  ["D", "People are allowed to walk across the bridge."],
  ["E", "Buses are allowed to cross the bridge."],
  ["F", "The Harbour Tunnel has not helped traffic congestion on the bridge."],
  ["G", "More than 182 000 vehicles cross the bridge daily."],
  ["H", "Horses can no longer cross the bridge."],
  ["I", "Bicycles are not allowed to cross the bridge."],
  ["J", "To go back and forward across the bridge costs $6."],
] as const

const SURVEY_PLACES = [
  ["A", "The town square"],
  ["B", "The train station"],
  ["C", "The university cafeteria"],
  ["D", "Dobbins department store"],
  ["E", "The corner of the High Street and College Road"],
  ["F", "The bus station"],
  ["G", "The corner of the High Street and Wilkins Road"],
] as const

const ROLES = [
  ["A", "Paid fishermen for unidentified finds."],
  ["B", "Caught a strange looking fish."],
  ["C", "Contacted scientists in Indonesia."],
  ["D", "Photographed a coelacanth seen by accident."],
  ["E", "First recognised the coelacanth for what it was."],
  ["F", "Bought a specimen of a coelacanth in a market."],
] as const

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
  value,
  onChange,
  onFocus,
  className,
}: {
  value: string
  onChange: (value: string) => void
  onFocus?: () => void
  className?: string
}) {
  return (
    <PaperBlank
      number={0}
      showNumber={false}
      value={value}
      onChange={onChange}
      onFocus={onFocus}
      className="align-baseline"
      inputClassName={cn("w-36 sm:w-48", className)}
    />
  )
}

export function isListeningMock5Quiz(title: string, questionCount: number) {
  return /listening\s*[—-]\s*mock test 5/i.test(title) && questionCount >= 40
}

export function listeningMock5Ids(questions: { id?: string }[]) {
  return questions.map((item) => item.id).filter(Boolean) as string[]
}

export function ListeningMock5Paper({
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
  const idAt = (index: number) => questions[index]?.id ?? ""
  const valueAt = (index: number) => answers[idAt(index)] ?? ""
  const setAt = (index: number, value: string) => {
    const id = idAt(index)
    if (id) onAnswer(id, value)
  }

  function toggleLetter(start: number, count: number, letter: string) {
    const key = letter.toLowerCase()
    const current = Array.from({ length: count }, (_, offset) => valueAt(start + offset).trim().toLowerCase())
    const existing = current.indexOf(key)
    if (existing >= 0) {
      setAt(start + existing, "")
      return
    }
    const empty = current.findIndex((item) => !item)
    if (empty >= 0) setAt(start + empty, key)
  }

  return (
    <div className="space-y-10 [&_*]:scroll-mt-56">
      <h2 className="text-center text-2xl font-bold tracking-tight text-[#1e2a5a] sm:text-3xl dark:text-indigo-100">
        ACADEMIC LISTENING PRACTICE TEST 5
      </h2>

      <section className="space-y-4">
        <div className="space-y-1">
          <SectionTitle>SECTION 1 Questions 1 – 10</SectionTitle>
          <SubTitle>Questions 1 – 5</SubTitle>
          <Instruction>Complete the form below.</Instruction>
          <Instruction>
            Write{" "}
            <strong className="font-bold uppercase">NO MORE THAN THREE WORDS OR SOME NUMBERS</strong>{" "}
            for each answer.
          </Instruction>
        </div>
        <div className="mx-auto max-w-xl border border-slate-800 bg-white text-[15px] dark:border-slate-300 dark:bg-card">
          <div className="border-b border-slate-800 px-3 py-2 text-sm font-semibold dark:border-slate-300">
            BUS PASS APPLICATION FORM
          </div>
          <div className="grid grid-cols-[11rem_1fr] border-b border-slate-800 text-sm dark:border-slate-300">
            <div className="border-r border-slate-800 px-3 py-1.5 font-semibold dark:border-slate-300">Example</div>
            <div className="px-3 py-1.5 font-semibold">Answer</div>
            <div className="border-r border-t border-slate-800 px-3 py-1.5 dark:border-slate-300">PASS APPLIED FOR</div>
            <div className="border-t border-slate-800 px-3 py-1.5 font-semibold dark:border-slate-300">1 month</div>
          </div>
          <FormLine label="NAME">
            <span ref={(el) => inputRef(0, el)}>
              Nathalie (1){" "}
              <Gap value={valueAt(0)} onChange={(v) => setAt(0, v)} onFocus={() => onFocus(0)} />
            </span>
          </FormLine>
          <FormLine label="ADDRESS">
            <div ref={(el) => inputRef(1, el)}>
              45 (2){" "}
              <Gap value={valueAt(1)} onChange={(v) => setAt(1, v)} onFocus={() => onFocus(1)} />
            </div>
            <div>Newlands</div>
            <div>Adelaide</div>
          </FormLine>
          <FormLine label="POSTCODE">
            <span ref={(el) => inputRef(2, el)}>
              (3){" "}
              <Gap value={valueAt(2)} onChange={(v) => setAt(2, v)} onFocus={() => onFocus(2)} className="w-28" />
            </span>
          </FormLine>
          <FormLine label="DATE OF BIRTH">13th May 1982</FormLine>
          <FormLine label="TEL NUMBER">
            <div ref={(el) => inputRef(3, el)} className="space-y-1">
              <span>
                (4){" "}
                <Gap value={valueAt(3)} onChange={(v) => setAt(3, v)} onFocus={() => onFocus(3)} className="w-40" />
              </span>
              <p className="text-xs italic text-slate-500">Note: Answer without spaces.</p>
            </div>
          </FormLine>
          <FormLine label="UNIVERSITY CARD SHOWN">Yes</FormLine>
          <FormLine label="ZONES REQUIRED">
            <span ref={(el) => inputRef(4, el)}>
              (5){" "}
              <Gap value={valueAt(4)} onChange={(v) => setAt(4, v)} onFocus={() => onFocus(4)} className="w-28" />
            </span>
          </FormLine>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 6 – 10</SubTitle>
          <Instruction>Complete the notes below.</Instruction>
          <Instruction>
            Write{" "}
            <strong className="font-bold uppercase">NO MORE THAN THREE WORDS OR SOME NUMBERS</strong>{" "}
            for each answer.
          </Instruction>
        </div>
        <div className="max-w-2xl space-y-5 border border-slate-800 p-4 text-[15px] leading-7 dark:border-slate-300">
          <p className="text-center font-bold">Adelaide Day Trips on the Bus</p>
          <Trip
            n="1"
            title="The MacDonald Nature Park"
            rows={[
              ["Outward Journey Leaves", "8.00am"],
              ["Length of Journey", "2 hours"],
              [
                "Return Journey Leaves",
                <span key="6" ref={(el) => inputRef(5, el)}>
                  (6){" "}
                  <Gap value={valueAt(5)} onChange={(v) => setAt(5, v)} onFocus={() => onFocus(5)} className="w-28" />
                </span>,
              ],
              ["Things to do/see", "Walk nature trails + MacDonald River"],
              ["Bring", "A camera"],
            ]}
          />
          <Trip
            n="2"
            title="Pearl Bay"
            rows={[
              ["Outward Journey Leaves", "9.00am"],
              [
                "Length of Journey",
                <span key="7" ref={(el) => inputRef(6, el)}>
                  (7){" "}
                  <Gap value={valueAt(6)} onChange={(v) => setAt(6, v)} onFocus={() => onFocus(6)} className="w-28" />
                </span>,
              ],
              ["Return Journey Leaves", "4.00pm"],
              [
                "Things to do/see",
                <span key="8" ref={(el) => inputRef(7, el)}>
                  Walk along (8){" "}
                  <Gap value={valueAt(7)} onChange={(v) => setAt(7, v)} onFocus={() => onFocus(7)} />{" "}
                  + see view
                  <div>Lie on the beach + swim</div>
                </span>,
              ],
              ["Bring", "Swimming gear + a towel"],
            ]}
          />
          <Trip
            n="3"
            title="The Huron Gold Mine"
            rows={[
              ["Outward Journey Leaves", "9.30am"],
              ["Length of Journey", "Half an hour"],
              [
                "Return Journey Leaves",
                <span key="9" ref={(el) => inputRef(8, el)}>
                  (9){" "}
                  <Gap value={valueAt(8)} onChange={(v) => setAt(8, v)} onFocus={() => onFocus(8)} className="w-28" />
                </span>,
              ],
              ["Things to do/see", "Go round the museum and tunnels. Find some gold!!"],
              [
                "Bring",
                <span key="10" ref={(el) => inputRef(9, el)}>
                  (10){" "}
                  <Gap value={valueAt(9)} onChange={(v) => setAt(9, v)} onFocus={() => onFocus(9)} />
                </span>,
              ],
            ]}
          />
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SectionTitle>SECTION 2 Questions 11 – 20</SectionTitle>
          <SubTitle>Questions 11 – 16</SubTitle>
          <Instruction>Complete the sentences below.</Instruction>
          <Instruction>
            Write <strong className="font-bold uppercase">NO MORE THAN 3 WORDS OR A NUMBER</strong> for
            each answer.
          </Instruction>
        </div>
        <ol className="list-none space-y-3 text-[15px] leading-7">
          <li ref={(el) => inputRef(10, el)}>
            11. The highest point of the bridge is 134m above{" "}
            <Gap value={valueAt(10)} onChange={(v) => setAt(10, v)} onFocus={() => onFocus(10)} />.
          </li>
          <li ref={(el) => inputRef(11, el)}>
            12. The two pairs of pylons are made of{" "}
            <Gap value={valueAt(11)} onChange={(v) => setAt(11, v)} onFocus={() => onFocus(11)} />.
          </li>
          <li ref={(el) => inputRef(12, el)}>
            13.{" "}
            <Gap value={valueAt(12)} onChange={(v) => setAt(12, v)} onFocus={() => onFocus(12)} className="w-28" />
            % of the steel for making the bridge came from the UK.
          </li>
          <li ref={(el) => inputRef(13, el)}>
            14. 800 families from{" "}
            <Gap value={valueAt(13)} onChange={(v) => setAt(13, v)} onFocus={() => onFocus(13)} className="w-24" />{" "}
            homes were moved without compensation to accommodate the construction of the approaches to the
            bridge.
          </li>
          <li ref={(el) => inputRef(14, el)}>
            15. People{" "}
            <Gap value={valueAt(14)} onChange={(v) => setAt(14, v)} onFocus={() => onFocus(14)} className="w-28" />{" "}
            was the main cause of death of workers while constructing the bridge.
          </li>
          <li ref={(el) => inputRef(15, el)}>
            16. Three{" "}
            <Gap value={valueAt(15)} onChange={(v) => setAt(15, v)} onFocus={() => onFocus(15)} />{" "}
            were made to mark the opening of the bridge. One is worth several hundred dollars today.
          </li>
        </ol>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 17 – 20</SubTitle>
          <Instruction>
            Which FOUR of the following facts are <strong>NOT</strong> true about the Sydney Harbour Bridge
            today?
          </Instruction>
          <Instruction>
            Choose FOUR letters (<strong>A – J</strong>) and write them in boxes 17 – 20.
          </Instruction>
        </div>
        <LetterList
          options={BRIDGE_FACTS}
          selected={[16, 17, 18, 19].map((index) => valueAt(index).trim().toLowerCase())}
          onToggle={(letter) => toggleLetter(16, 4, letter)}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          {[16, 17, 18, 19].map((index) => (
            <div key={index} ref={(el) => inputRef(index, el)} className="flex items-center gap-3">
              <span className="w-8 font-semibold">{index + 1}.</span>
              <Input
                value={valueAt(index)}
                onChange={(e) => setAt(index, e.target.value)}
                onFocus={() => onFocus(index)}
                aria-label={`Answer ${index + 1}`}
                className="h-9 w-20 border-slate-300 uppercase"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SectionTitle>SECTION 3 Questions 21 – 30</SectionTitle>
          <SubTitle>Questions 21 – 27</SubTitle>
          <Instruction>Complete the sentences below.</Instruction>
          <Instruction>
            Write <strong className="font-bold uppercase">NO MORE THAN 3 WORDS</strong> for each answer.
          </Instruction>
        </div>
        <ol className="list-none space-y-3 text-[15px] leading-7">
          <li ref={(el) => inputRef(20, el)}>
            21. While waiting for Phil, Mel and Laura were{" "}
            <Gap value={valueAt(20)} onChange={(v) => setAt(20, v)} onFocus={() => onFocus(20)} className="w-32" />.
          </li>
          <li ref={(el) => inputRef(21, el)}>
            22. A telephone survey was rejected because it would be{" "}
            <Gap value={valueAt(21)} onChange={(v) => setAt(21, v)} onFocus={() => onFocus(21)} />.
          </li>
          <li ref={(el) => inputRef(22, el)}>
            23. A mail survey was rejected because it would{" "}
            <Gap value={valueAt(22)} onChange={(v) => setAt(22, v)} onFocus={() => onFocus(22)} />.
          </li>
          <li ref={(el) => inputRef(23, el)}>
            24. The best number of people to survey would be{" "}
            <Gap value={valueAt(23)} onChange={(v) => setAt(23, v)} onFocus={() => onFocus(23)} className="w-24" />.
          </li>
          <li ref={(el) => inputRef(24, el)}>
            25. If their survey only included 100 people, it would not be{" "}
            <Gap value={valueAt(24)} onChange={(v) => setAt(24, v)} onFocus={() => onFocus(24)} />.
          </li>
          <li ref={(el) => inputRef(25, el)}>
            26. The number of people that Laura, Phil and Mel agree to survey was{" "}
            <Gap value={valueAt(25)} onChange={(v) => setAt(25, v)} onFocus={() => onFocus(25)} className="w-24" />.
          </li>
          <li ref={(el) => inputRef(26, el)}>
            27. The number of questions in the survey was agreed to be{" "}
            <Gap value={valueAt(26)} onChange={(v) => setAt(26, v)} onFocus={() => onFocus(26)} className="w-20" />.
          </li>
        </ol>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 28 – 30</SubTitle>
          <Instruction>
            Circle <strong>THREE</strong> letters <strong>A – G</strong>.
          </Instruction>
          <Instruction>What are the three locations that Laura, Phil and Mel chose for their survey?</Instruction>
        </div>
        <LetterList
          options={SURVEY_PLACES}
          selected={[27, 28, 29].map((index) => valueAt(index).trim().toLowerCase())}
          onToggle={(letter) => toggleLetter(27, 3, letter)}
        />
        <div className="grid gap-3 sm:grid-cols-3">
          {[27, 28, 29].map((index) => (
            <div key={index} ref={(el) => inputRef(index, el)} className="flex items-center gap-3">
              <span className="font-semibold">{index + 1}.</span>
              <Input
                value={valueAt(index)}
                onChange={(e) => setAt(index, e.target.value)}
                onFocus={() => onFocus(index)}
                aria-label={`Answer ${index + 1}`}
                className="h-9 w-20 border-slate-300 uppercase"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SectionTitle>SECTION 4 Questions 31 – 40</SectionTitle>
          <SubTitle>Questions 31 – 34</SubTitle>
          <Instruction>
            Complete the table below by matching the individual with their role in the lecture on the
            coelacanth.
          </Instruction>
          <Instruction>
            Write the appropriate letters (<strong>A – F</strong>). There are more roles than individuals,
            so you will not need to use them all.
          </Instruction>
        </div>
        <div className="max-w-xl border border-slate-800 p-4 text-[15px] dark:border-slate-300">
          <p className="mb-2 text-center font-bold">ROLES</p>
          <ul className="space-y-1">
            {ROLES.map(([letter, text]) => (
              <li key={letter}>
                <span className="mr-2 font-semibold">{letter}</span>
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="max-w-xl space-y-3">
          {[
            [30, "Dr. J.L. B. Smith"],
            [31, "Marjorie Courtney-Latimer"],
            [32, "Dr. Mark Erdmann"],
            [33, "Captain Goosen"],
          ].map(([index, name]) => (
            <div key={name as string} ref={(el) => inputRef(index as number, el)} className="flex items-center gap-3">
              <span className="min-w-0 flex-1 text-[15px]">
                {name} ({(index as number) + 1})
              </span>
              <Input
                value={valueAt(index as number)}
                onChange={(e) => setAt(index as number, e.target.value)}
                onFocus={() => onFocus(index as number)}
                aria-label={`Answer ${(index as number) + 1}`}
                className="h-9 w-20 border-slate-300 uppercase"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-5">
        <div className="space-y-1">
          <SubTitle>Questions 35 – 40</SubTitle>
          <Instruction>
            Choose the correct letters <strong>A – C</strong>.
          </Instruction>
        </div>
        {[
          [34, 35, "The coelacanth was..."],
          [35, 36, "The only difference between the Comoros coelacanth and the Sulawesi coelacanth is..."],
          [36, 37, "Coelacanths seemed to have their greatest population..."],
          [37, 38, "Modern coelacanths probably left no fossilized remains over the past 80 million years because..."],
          [38, 39, "Scientists had a better understanding of the coelacanth after 1991 because..."],
          [39, 40, "On the 1991 expedition, scientists studied the coelacanth..."],
        ].map(([index, number, prompt]) => {
          const question = questions[index as number]
          const qid = question?.id ?? `q-${number}`
          return (
            <div key={number as number} ref={(el) => inputRef(index as number, el)} className="space-y-3">
              <p className="text-[15px]">
                <span className="font-semibold">{number}.</span> {prompt}
              </p>
              <RadioGroup
                value={valueAt(index as number) || undefined}
                onValueChange={(value) => {
                  onFocus(index as number)
                  setAt(index as number, value)
                }}
                className="space-y-2"
              >
                {(question?.options ?? []).map((opt, optIndex) => (
                  <div
                    key={opt.id}
                    className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2.5 shadow-sm dark:border-border dark:bg-card"
                  >
                    <RadioGroupItem value={opt.id} id={`${qid}-${opt.id}`} className="mt-0.5 border-slate-400" />
                    <Label htmlFor={`${qid}-${opt.id}`} className="flex-1 cursor-pointer font-normal leading-relaxed">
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
    </div>
  )
}

function FormLine({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[11rem_1fr] border-t border-slate-300 text-[15px] dark:border-border">
      <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
        {label}
      </div>
      <div className="px-3 py-2">{children}</div>
    </div>
  )
}

function Trip({
  n,
  title,
  rows,
}: {
  n: string
  title: string
  rows: Array<[string, ReactNode]>
}) {
  return (
    <div className="grid grid-cols-[11rem_1fr] gap-y-1">
      <span className="font-semibold">{n}</span>
      <span className="font-semibold">{title}</span>
      {rows.map(([label, value]) => (
        <span key={label} className="contents">
          <span className="text-slate-700 dark:text-slate-300">{label}</span>
          <span>{value}</span>
        </span>
      ))}
    </div>
  )
}

function LetterList({
  options,
  selected,
  onToggle,
}: {
  options: readonly (readonly [string, string])[]
  selected: string[]
  onToggle: (letter: string) => void
}) {
  return (
    <ul className="max-w-xl space-y-1 border border-slate-800 p-3 text-[15px] dark:border-slate-300">
      {options.map(([letter, text]) => {
        const on = selected.includes(letter.toLowerCase())
        return (
          <li key={letter}>
            <button
              type="button"
              onClick={() => onToggle(letter)}
              className={cn(
                "flex w-full items-start gap-2 rounded px-1 py-0.5 text-left hover:bg-slate-50 dark:hover:bg-muted",
                on && "bg-sky-50 font-medium text-sky-900 dark:bg-sky-950/40 dark:text-sky-100",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold",
                  on ? "border-sky-600 bg-sky-600 text-white" : "border-slate-400",
                )}
              >
                {letter}
              </span>
              <span>{text}</span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
