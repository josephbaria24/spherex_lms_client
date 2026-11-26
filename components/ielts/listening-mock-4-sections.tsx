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

function FormRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[11rem_1fr] border-t border-slate-300 dark:border-border">
      <div className="px-3 py-2 text-xs font-semibold uppercase tracking-wide text-slate-600 dark:text-slate-300">
        {label}
      </div>
      <div className="px-3 py-2">{children}</div>
    </div>
  )
}

export function isListeningMock4Quiz(title: string, questionCount: number) {
  return /listening\s*[—-]\s*mock test 4/i.test(title) && questionCount >= 40
}

export function listeningMock4Ids(questions: { id?: string }[]) {
  return questions.map((item) => item.id).filter(Boolean) as string[]
}

export function ListeningMock4Paper({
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

  const mcItems = [
    { index: 5, number: 6, prompt: "When is Mike's wife's first appointment?" },
    { index: 6, number: 7, prompt: "What is the surgery's phone number?" },
    {
      index: 7,
      number: 8,
      prompt: "What is the name of the girl with whom Mike is speaking at the surgery?",
    },
    { index: 8, number: 9, prompt: "What's the night doctor's mobile number?" },
    {
      index: 9,
      number: 10,
      prompt: "Which of the following does the surgery NOT make a charge for?",
    },
  ]

  const tsunamiMc = [
    { index: 30, number: 31, prompt: "The Pacific is more prone to tsunami because..." },
    { index: 31, number: 32, prompt: "The biggest tsunami are usually created by..." },
    {
      index: 32,
      number: 33,
      prompt: "Tsunami are difficult to detect in deep water because of...",
    },
  ]

  return (
    <div className="space-y-10 [&_*]:scroll-mt-56">
      <h2 className="text-center text-2xl font-bold tracking-tight text-[#1e2a5a] sm:text-3xl dark:text-indigo-100">
        LISTENING PRACTICE TEST 4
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
          <div className="border-b border-slate-800 px-4 py-3 text-center font-semibold dark:border-slate-300">
            <div>Oakham Surgery</div>
            <div>New Patient Form</div>
          </div>
          <div className="grid grid-cols-[11rem_1fr] bg-slate-300 text-sm font-semibold dark:bg-slate-600 dark:text-white">
            <div className="px-3 py-1.5">Example</div>
            <div className="px-3 py-1.5">Answer</div>
          </div>
          <div className="grid grid-cols-[11rem_1fr] border-t border-slate-800 bg-slate-100 text-sm dark:border-slate-300 dark:bg-muted/40">
            <div className="px-3 py-1.5 font-semibold">NEW PATIENT&apos;S ROAD</div>
            <div className="px-3 py-1.5">Dawson Road</div>
          </div>
          <FormRow label="FULL NAME">
            <span ref={(el) => inputRef(0, el)} className="inline-flex items-center gap-2">
              Mike (1)
              <Gap number={1} value={valueAt(0)} onChange={(v) => setAt(0, v)} onFocus={() => onFocus(0)} />
            </span>
          </FormRow>
          <FormRow label="WIFE'S FIRST NAME">Janet</FormRow>
          <FormRow label="CHILDREN'S FIRST NAMES">
            <div ref={(el) => inputRef(1, el)} className="space-y-1">
              <div className="flex items-center gap-2">
                <span>1st (2)</span>
                <Gap number={2} value={valueAt(1)} onChange={(v) => setAt(1, v)} onFocus={() => onFocus(1)} className="w-28" />
              </div>
              <div>2nd</div>
              <div>3rd</div>
              <div>4th</div>
            </div>
          </FormRow>
          <FormRow label="ADDRESS">
            <div>52 Dawson Road</div>
            <div ref={(el) => inputRef(2, el)} className="flex items-center gap-2">
              <span>(3)</span>
              <Gap number={3} value={valueAt(2)} onChange={(v) => setAt(2, v)} onFocus={() => onFocus(2)} />
            </div>
            <div>Melbourne</div>
          </FormRow>
          <FormRow label="HEALTH CARD NUMBER">
            <div ref={(el) => inputRef(3, el)} className="space-y-1">
              <div className="flex items-center gap-2">
                <span>(4)</span>
                <Gap
                  number={4}
                  value={valueAt(3)}
                  onChange={(v) => setAt(3, v)}
                  onFocus={() => onFocus(3)}
                  className="w-40"
                />
              </div>
              <p className="text-xs italic text-slate-500">Note: Answer without spaces.</p>
            </div>
          </FormRow>
          <FormRow label="WIFE'S HEALTH CARD NUMBER">will give later</FormRow>
          <FormRow label="PREFERRED DOCTOR SELECTED">
            <span ref={(el) => inputRef(4, el)} className="inline-flex items-center gap-2">
              Dr. (5)
              <Gap number={5} value={valueAt(4)} onChange={(v) => setAt(4, v)} onFocus={() => onFocus(4)} />
            </span>
          </FormRow>
        </div>
      </section>

      <section className="space-y-5">
        <div className="space-y-1">
          <SubTitle>Questions 6 – 10</SubTitle>
          <Instruction>
            Circle the correct letters <strong>A – C</strong>.
          </Instruction>
        </div>
        {mcItems.map((item) => (
          <McBlock
            key={item.number}
            question={questions[item.index]}
            number={item.number}
            prompt={item.prompt}
            value={valueAt(item.index)}
            onChange={(value) => setAt(item.index, value)}
            onFocus={() => onFocus(item.index)}
            inputRef={(el) => inputRef(item.index, el)}
          />
        ))}
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SectionTitle>SECTION 2 Questions 11 – 20</SectionTitle>
          <SubTitle>Questions 11 – 16</SubTitle>
          <Instruction>Complete the notes below.</Instruction>
          <Instruction>
            Write{" "}
            <strong className="font-bold uppercase">NO MORE THAN THREE WORDS OR A NUMBER</strong> for
            each answer.
          </Instruction>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-[15px]">
            <tbody>
              <tr>
                <td rowSpan={4} className="w-28 border border-slate-800 px-2 py-2 align-top font-semibold underline dark:border-slate-300">
                  Joining Library
                </td>
                <td rowSpan={4} className="w-32 border border-slate-800 px-2 py-2 align-top dark:border-slate-300">
                  You will need:
                </td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  A completed application form.
                </td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(10, el)}>
                    (11){" "}
                    <Gap number={11} value={valueAt(10)} onChange={(v) => setAt(10, v)} onFocus={() => onFocus(10)} />
                  </span>
                </td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(11, el)}>
                    (12){" "}
                    <Gap number={12} value={valueAt(11)} onChange={(v) => setAt(11, v)} onFocus={() => onFocus(11)} />
                  </span>
                </td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">Two passport photos.</td>
              </tr>
              <tr>
                <td rowSpan={3} className="border border-slate-800 px-2 py-2 align-top font-semibold underline dark:border-slate-300">
                  Opening Hours
                </td>
                <td className="border border-slate-800 px-2 py-2 dark:border-slate-300">Library</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(12, el)}>
                    8am – 10pm (13){" "}
                    <Gap number={13} value={valueAt(12)} onChange={(v) => setAt(12, v)} onFocus={() => onFocus(12)} className="w-28" />
                  </span>
                </td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-2 py-2 dark:border-slate-300">Reception</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(13, el)}>
                    9am – 5pm (– 6.30 on (14){" "}
                    <Gap number={14} value={valueAt(13)} onChange={(v) => setAt(13, v)} onFocus={() => onFocus(13)} className="w-28" />
                    )
                  </span>
                </td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-2 py-2 dark:border-slate-300" />
                <td className="border border-slate-800 px-3 py-2 text-sm dark:border-slate-300">
                  (Mon – Sat; closed on Sundays)
                </td>
              </tr>
              <tr>
                <td rowSpan={3} className="border border-slate-800 px-2 py-2 align-top font-semibold underline dark:border-slate-300">
                  Borrowing
                </td>
                <td className="border border-slate-800 px-2 py-2 dark:border-slate-300">Undergraduates</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">4 books</td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-2 py-2 dark:border-slate-300">Postgraduates</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(14, el)}>
                    (15){" "}
                    <Gap number={15} value={valueAt(14)} onChange={(v) => setAt(14, v)} onFocus={() => onFocus(14)} className="w-16" />{" "}
                    books
                  </span>
                </td>
              </tr>
              <tr>
                <td colSpan={2} className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(15, el)}>
                    Borrowing for 2 weeks + (16){" "}
                    <Gap number={16} value={valueAt(15)} onChange={(v) => setAt(15, v)} onFocus={() => onFocus(15)} className="w-28" />{" "}
                    renewals (in person)
                  </span>
                  <div>No renewals over phone</div>
                  <div>Late return penalty: £2 per week</div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 17 – 20</SubTitle>
          <Instruction>Label the library layout below.</Instruction>
        </div>
        <div className="max-w-md space-y-4 text-[15px]">
          <div className="flex items-start gap-4">
            <span className="w-28 shrink-0 pt-3 font-medium">Ground Floor</span>
            <div className="flex-1 space-y-2 border border-slate-800 p-3 dark:border-slate-300">
              <div>reception</div>
              <div ref={(el) => inputRef(16, el)}>
                (17){" "}
                <Gap number={17} value={valueAt(16)} onChange={(v) => setAt(16, v)} onFocus={() => onFocus(16)} />
              </div>
              <div ref={(el) => inputRef(17, el)}>
                bathrooms; (18){" "}
                <Gap number={18} value={valueAt(17)} onChange={(v) => setAt(17, v)} onFocus={() => onFocus(17)} />
              </div>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="w-28 shrink-0 pt-3 font-medium">First Floor</span>
            <div ref={(el) => inputRef(18, el)} className="flex-1 border border-slate-800 p-3 dark:border-slate-300">
              (19){" "}
              <Gap number={19} value={valueAt(18)} onChange={(v) => setAt(18, v)} onFocus={() => onFocus(18)} className="w-28" />{" "}
              section
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="w-28 shrink-0 pt-3 font-medium">Second Floor</span>
            <div className="flex-1 border border-slate-800 p-3 dark:border-slate-300">Science Section</div>
          </div>
          <div className="flex items-center gap-3">
            <span ref={(el) => inputRef(19, el)} className="inline-flex items-center gap-2">
              (20)
              <Gap number={20} value={valueAt(19)} onChange={(v) => setAt(19, v)} onFocus={() => onFocus(19)} className="w-32" />
            </span>
            <span className="h-px w-8 bg-slate-800 dark:bg-slate-300" />
            <div className="border border-slate-800 px-4 py-3 dark:border-slate-300">Stack System</div>
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SectionTitle>SECTION 3 Questions 21 – 30</SectionTitle>
          <SubTitle>Questions 21 – 24</SubTitle>
          <Instruction>
            Write{" "}
            <strong className="font-bold uppercase">NO MORE THAN THREE WORDS OR A NUMBER</strong> for
            each answer.
          </Instruction>
        </div>
        {[
          [20, 21, "When will Simon begin writing his essay?"],
          [21, 22, "According to Simon, what kind of problems did Jaguar have in the 1970s and 80s?"],
          [22, 23, "What is the word limit for the essay?"],
          [23, 24, "What is the preferable method for handing in the essay?"],
        ].map(([index, number, prompt]) => (
          <div key={number as number} ref={(el) => inputRef(index as number, el)} className="space-y-2">
            <p className="text-[15px]">
              <span className="font-semibold">{number}.</span> {prompt}
            </p>
            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-border dark:bg-card">
              <Gap
                number={number as number}
                value={valueAt(index as number)}
                onChange={(v) => setAt(index as number, v)}
                onFocus={() => onFocus(index as number)}
              />
              {number === 23 ? <span>words</span> : null}
            </div>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 25 – 27</SubTitle>
          <Instruction>Complete the sentences below.</Instruction>
          <Instruction>
            Write <strong className="font-bold uppercase">NO MORE THAN 3 WORDS</strong> for each answer.
          </Instruction>
        </div>
        <ol className="list-none space-y-3 text-[15px] leading-7">
          <li ref={(el) => inputRef(24, el)}>
            25. Jennifer wants to write about how{" "}
            <Gap number={25} value={valueAt(24)} onChange={(v) => setAt(24, v)} onFocus={() => onFocus(24)} />{" "}
            are used by supermarkets.
          </li>
          <li ref={(el) => inputRef(25, el)}>
            26. Jennifer found some publications in the library{" "}
            <Gap number={26} value={valueAt(25)} onChange={(v) => setAt(25, v)} onFocus={() => onFocus(25)} />{" "}
            to help her analysis.
          </li>
          <li ref={(el) => inputRef(26, el)}>
            27. The tutor warned Jennifer about{" "}
            <Gap number={27} value={valueAt(26)} onChange={(v) => setAt(26, v)} onFocus={() => onFocus(26)} />{" "}
            in her work.
          </li>
        </ol>
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 28 – 30</SubTitle>
          <Instruction>Complete the tutor&apos;s summary notes on Melanie below.</Instruction>
          <Instruction>
            Write <strong className="font-bold uppercase">NO MORE THAN THREE WORDS</strong> for each
            answer.
          </Instruction>
        </div>
        <div className="max-w-xl space-y-2 border border-slate-800 p-4 text-[15px] leading-7 dark:border-slate-300">
          <p className="font-semibold underline">Notes on Student Essays</p>
          <p>
            Student Melanie needs an{" "}
            <span ref={(el) => inputRef(27, el)}>
              (28){" "}
              <Gap number={28} value={valueAt(27)} onChange={(v) => setAt(27, v)} onFocus={() => onFocus(27)} className="w-32" />
            </span>{" "}
            as she has been unwell with the flu. She will get a{" "}
            <span ref={(el) => inputRef(28, el)}>
              (29){" "}
              <Gap number={29} value={valueAt(28)} onChange={(v) => setAt(28, v)} onFocus={() => onFocus(28)} />
            </span>{" "}
            from the doctor. She&apos;s going to write about{" "}
            <span ref={(el) => inputRef(29, el)}>
              (30){" "}
              <Gap number={30} value={valueAt(29)} onChange={(v) => setAt(29, v)} onFocus={() => onFocus(29)} />
            </span>{" "}
            in the UK and their effect on housing trends. She should be on track with the essay by the
            end of the weekend.
          </p>
        </div>
      </section>

      <section className="space-y-5">
        <div className="space-y-1">
          <SectionTitle>SECTION 4 Questions 31 – 40</SectionTitle>
          <SubTitle>Questions 31 – 33</SubTitle>
          <Instruction>
            Choose the correct letters <strong>A – C</strong>.
          </Instruction>
        </div>
        {tsunamiMc.map((item) => (
          <McBlock
            key={item.number}
            question={questions[item.index]}
            number={item.number}
            prompt={item.prompt}
            value={valueAt(item.index)}
            onChange={(value) => setAt(item.index, value)}
            onFocus={() => onFocus(item.index)}
            inputRef={(el) => inputRef(item.index, el)}
          />
        ))}
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 34 and 35</SubTitle>
          <Instruction>
            Write <strong className="font-bold uppercase">NO MORE THAN THREE WORDS</strong> for each
            answer.
          </Instruction>
          <Instruction>
            List the two ways which the National Oceanic and Atmospheric Administration has set up to
            detect tsunami.
          </Instruction>
        </div>
        {[33, 34].map((index) => (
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
      </section>

      <section className="space-y-4">
        <div className="space-y-1">
          <SubTitle>Questions 36 – 40</SubTitle>
          <Instruction>Complete the notes below.</Instruction>
          <Instruction>
            Write{" "}
            <strong className="font-bold uppercase">NO MORE THAN THREE WORDS OR A NUMBER</strong> for
            each answer.
          </Instruction>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-[15px]">
            <thead>
              <tr>
                <th colSpan={4} className="border border-slate-800 px-3 py-2 text-left font-bold dark:border-slate-300">
                  TSUNAMI EXAMPLES
                </th>
              </tr>
              <tr className="bg-slate-100 dark:bg-muted">
                {["When Happened", "Cause", "Deaths Caused", "Wave Height"].map((heading) => (
                  <th
                    key={heading}
                    className="border border-slate-800 px-3 py-2 text-left font-semibold dark:border-slate-300"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">1992</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(35, el)}>
                    (36){" "}
                    <Gap number={36} value={valueAt(35)} onChange={(v) => setAt(35, v)} onFocus={() => onFocus(35)} />
                  </span>
                </td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">none</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">3 feet</td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">1992</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">Underwater earthquake</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">none</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(36, el)}>
                    (37){" "}
                    <Gap number={37} value={valueAt(36)} onChange={(v) => setAt(36, v)} onFocus={() => onFocus(36)} className="w-28" />
                  </span>
                </td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">1998</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(37, el)}>
                    (38){" "}
                    <Gap number={38} value={valueAt(37)} onChange={(v) => setAt(37, v)} onFocus={() => onFocus(37)} />
                  </span>
                </td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">1200</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">23 feet</td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">1998</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  Underwater volcanic eruption
                </td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">3000</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">40 feet</td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">1896</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">Underwater earthquake</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(38, el)}>
                    (39){" "}
                    <Gap number={39} value={valueAt(38)} onChange={(v) => setAt(38, v)} onFocus={() => onFocus(38)} className="w-28" />
                  </span>
                </td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">35 feet</td>
              </tr>
              <tr>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">8000 years ago</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">Underwater landslide</td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">
                  <span ref={(el) => inputRef(39, el)}>
                    (40){" "}
                    <Gap number={40} value={valueAt(39)} onChange={(v) => setAt(39, v)} onFocus={() => onFocus(39)} className="w-28" />
                  </span>
                </td>
                <td className="border border-slate-800 px-3 py-2 dark:border-slate-300">30 feet</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

function McBlock({
  question,
  number,
  prompt,
  value,
  onChange,
  onFocus,
  inputRef,
}: {
  question?: QuizQuestion
  number: number
  prompt: string
  value: string
  onChange: (value: string) => void
  onFocus: () => void
  inputRef: (el: HTMLElement | null) => void
}) {
  const qid = question?.id ?? `q-${number}`
  return (
    <div ref={inputRef} className="space-y-3">
      <p className="text-[15px] text-slate-800 dark:text-slate-100">
        <span className="font-semibold">{number}.</span> {prompt}
      </p>
      <RadioGroup
        value={value || undefined}
        onValueChange={(next) => {
          onFocus()
          onChange(next)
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
}
