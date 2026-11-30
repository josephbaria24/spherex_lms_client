"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { apiPost, ApiError } from "@/lib/api"
import { assetUrl } from "@/lib/asset-url"
import type { PublicReviewerQuizDetail } from "@/lib/public-reviewers"
import { MathText } from "@/components/reviewers/math-text"
import { ListeningLostPropertyForm } from "@/components/ielts/listening-lost-property-form"
import {
  ListeningCampusMap,
  ListeningJohnJaneTable,
  ListeningMcSection3134,
  ListeningOilTechniquesTable,
  ListeningQuestion40,
  ListeningShortAnswers2629,
  ListeningStudentFacilitiesNotes,
} from "@/components/ielts/listening-mock-sections"
import {
  cleanListeningMock2McPrompt,
  isListeningMock2Quiz,
  listeningMock2Ids,
  ListeningMock2Q11to15,
  ListeningMock2Q16to20,
  ListeningMock2Q21to26,
  ListeningMock2Q27to30,
  ListeningMock2Q31to33,
  ListeningMock2Q34to40,
  ListeningMock2Q7to10,
  ListeningMock2Section1Mc,
} from "@/components/ielts/listening-mock-2-sections"
import {
  isListeningMock3Quiz,
  listeningMock3Ids,
  ListeningMock3Paper,
} from "@/components/ielts/listening-mock-3-sections"
import {
  isListeningMock4Quiz,
  listeningMock4Ids,
  ListeningMock4Paper,
} from "@/components/ielts/listening-mock-4-sections"
import {
  isListeningMock5Quiz,
  listeningMock5Ids,
  ListeningMock5Paper,
} from "@/components/ielts/listening-mock-5-sections"
import {
  isWritingMock1Quiz,
  writingMock1Ids,
  WritingMock1Paper,
} from "@/components/ielts/writing-mock-1-paper"
import {
  isWritingMock2Quiz,
  writingMock2Ids,
  WritingMock2Paper,
} from "@/components/ielts/writing-mock-2-paper"
import {
  isWritingMock3Quiz,
  writingMock3Ids,
  WritingMock3Paper,
} from "@/components/ielts/writing-mock-3-paper"
import {
  isWritingMock4Quiz,
  writingMock4Ids,
  WritingMock4Paper,
} from "@/components/ielts/writing-mock-4-paper"
import {
  isWritingMock5Quiz,
  writingMock5Ids,
  WritingMock5Paper,
} from "@/components/ielts/writing-mock-5-paper"
import {
  speakingMockIds,
  speakingMockNumber,
  SpeakingMockPaper,
} from "@/components/ielts/speaking-mock-paper"
import {
  groupReadingQuestions,
  parseReadingDocument,
  passageRangeForGroup,
  ReadingExamTitle,
  ReadingPassageBanner,
  ReadingPassageBody,
  ReadingPassageView,
  ReadingProgressFab,
  ReadingQuestionGroupView,
} from "@/components/ielts/reading-mock-document"
import { toast } from "sonner"
import {
  HiCancel,
  HiClock,
  HiHeadphones,
  HiRotateClockwise,
  HiTick,
  HiVolumeHigh,
} from "@/components/icons/hugeicons"
import { cn } from "@/lib/utils"

type Accent = "sky" | "indigo" | "amber" | "rose" | "teal"

type ReviewerQuizTakerProps = {
  quiz: PublicReviewerQuizDetail
  accent?: Accent
}

function formatTime(totalSeconds: number) {
  const m = Math.floor(totalSeconds / 60)
  const s = totalSeconds % 60
  return `${m}:${s.toString().padStart(2, "0")}`
}

function wordCount(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length
}

function WrittenResponse({
  value,
  minimum,
  onChange,
}: {
  value: string
  minimum: number
  onChange: (value: string) => void
}) {
  const count = wordCount(value)
  const goal = Number.isFinite(minimum) && minimum > 0 ? minimum : 1
  return (
    <div className="mt-4 space-y-2">
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Write your response"
        className="min-h-40 bg-slate-50/80 dark:bg-muted/40"
      />
      <p className={cn("text-xs", count >= goal ? "text-teal-700 dark:text-teal-300" : "text-slate-500")}>
        {count} / {goal} words. This checks length only. It is not an examiner score.
      </p>
    </div>
  )
}

function parseAudioAnswer(value: string | undefined): { url: string; seconds: number } | null {
  if (!value) return null
  try {
    const parsed = JSON.parse(value) as { url?: unknown; seconds?: unknown }
    if (typeof parsed.url !== "string" || !parsed.url) return null
    const seconds = Number(parsed.seconds)
    if (!Number.isFinite(seconds)) return null
    return { url: parsed.url, seconds }
  } catch {
    return null
  }
}

function isIosDevice() {
  const ua = navigator.userAgent
  const iPadOs = navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1
  return /iPad|iPhone|iPod/.test(ua) || iPadOs
}

function recordingMimeType() {
  if (typeof MediaRecorder === "undefined") return ""
  const preferred = isIosDevice()
    ? ["audio/mp4", "audio/aac", "audio/webm"]
    : ["audio/webm;codecs=opus", "audio/webm", "audio/ogg;codecs=opus", "audio/ogg", "audio/mp4"]
  return preferred.find((type) => MediaRecorder.isTypeSupported(type)) ?? ""
}

function audioExtension(type: string) {
  if (type.includes("mp4") || type.includes("m4a") || type.includes("aac")) return "m4a"
  if (type.includes("ogg")) return "ogg"
  if (type.includes("wav")) return "wav"
  if (type.includes("mpeg") || type.includes("mp3")) return "mp3"
  return "webm"
}

function AudioResponse({
  minimum,
  value,
  onChange,
}: {
  minimum: number
  value: string
  onChange: (value: string) => void
}) {
  const goal = Number.isFinite(minimum) && minimum > 0 ? minimum : 1
  const saved = parseAudioAnswer(value)
  const [recording, setRecording] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<Blob[]>([])
  const startedRef = useRef(0)
  const timerRef = useRef<number | null>(null)
  const audioContextRef = useRef<AudioContext | null>(null)
  const frameRef = useRef<number | null>(null)
  const lastVoiceRef = useRef(0)
  const monitorStreamRef = useRef<MediaStream | null>(null)
  const fileRef = useRef<HTMLInputElement | null>(null)
  const [levels, setLevels] = useState<number[]>(() => Array.from({ length: 24 }, () => 0))
  const [hearingVoice, setHearingVoice] = useState(false)
  const [recorderReady, setRecorderReady] = useState(false)

  useEffect(() => {
    setRecorderReady(typeof MediaRecorder !== "undefined" && Boolean(navigator.mediaDevices?.getUserMedia))
  }, [])

  useEffect(() => {
    return () => {
      stopMonitor()
      const recorder = recorderRef.current
      if (recorder && recorder.state !== "inactive") recorder.stop()
      recorder?.stream.getTracks().forEach((track) => track.stop())
    }
  }, [])

  function stopTimer() {
    if (timerRef.current) window.clearInterval(timerRef.current)
    timerRef.current = null
  }

  function stopMonitor() {
    stopTimer()
    if (frameRef.current != null) cancelAnimationFrame(frameRef.current)
    frameRef.current = null
    void audioContextRef.current?.close()
    audioContextRef.current = null
    setLevels(Array.from({ length: 24 }, () => 0))
    setHearingVoice(false)
  }

  async function watchVoice(stream: MediaStream) {
    const AudioCtx =
      window.AudioContext ||
      (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    const context = new AudioCtx()
    audioContextRef.current = context
    await context.resume().catch(() => undefined)
    const source = context.createMediaStreamSource(stream)
    const analyser = context.createAnalyser()
    analyser.fftSize = 256
    analyser.smoothingTimeConstant = 0.75
    source.connect(analyser)
    const bins = new Uint8Array(analyser.frequencyBinCount)
    let frame = 0
    const draw = () => {
      analyser.getByteFrequencyData(bins)
      const bars = 24
      const step = Math.max(1, Math.floor(bins.length / bars))
      const next: number[] = []
      let total = 0
      for (let i = 0; i < bars; i++) {
        let sum = 0
        for (let j = 0; j < step; j++) sum += bins[i * step + j] ?? 0
        const level = sum / step / 255
        next.push(level)
        total += level
      }
      if (total / bars > 0.08) lastVoiceRef.current = Date.now()
      frame += 1
      if (frame % 2 === 0) {
        setLevels(next)
        setHearingVoice(Date.now() - lastVoiceRef.current < 1200)
      }
      frameRef.current = requestAnimationFrame(draw)
    }
    draw()
  }

  function releaseStreams(stream?: MediaStream) {
    stream?.getTracks().forEach((track) => track.stop())
    monitorStreamRef.current?.getTracks().forEach((track) => track.stop())
    monitorStreamRef.current = null
  }

  async function start() {
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      fileRef.current?.click()
      return
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          channelCount: 1,
        },
      })
      const mimeType = recordingMimeType()
      let recorder: MediaRecorder
      try {
        recorder = new MediaRecorder(
          stream,
          mimeType ? { mimeType, audioBitsPerSecond: 128000 } : undefined,
        )
      } catch {
        recorder = new MediaRecorder(stream)
      }
      chunksRef.current = []
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunksRef.current.push(event.data)
      }
      recorder.onstop = () => {
        const seconds = Math.max(1, Math.round((Date.now() - startedRef.current) / 1000))
        const type = recorder.mimeType || mimeType || (isIosDevice() ? "audio/mp4" : "audio/webm")
        const blob = new Blob(chunksRef.current, { type })
        releaseStreams(stream)
        if (blob.size < 1000) {
          toast.error("Nothing was captured. Speak closer to the microphone and record again.")
          return
        }
        setPreviewUrl((current) => {
          if (current?.startsWith("blob:")) URL.revokeObjectURL(current)
          return URL.createObjectURL(blob)
        })
        void upload(blob, seconds)
      }
      recorderRef.current = recorder
      startedRef.current = Date.now()
      lastVoiceRef.current = 0
      setElapsed(0)
      setHearingVoice(false)
      const monitorStream = stream.clone()
      monitorStreamRef.current = monitorStream
      void watchVoice(monitorStream)
      recorder.start(250)
      setRecording(true)
      timerRef.current = window.setInterval(() => {
        setElapsed(Math.round((Date.now() - startedRef.current) / 1000))
      }, 250)
    } catch {
      toast.error("Allow microphone access, or upload a voice memo instead.")
      fileRef.current?.click()
    }
  }

  function stop() {
    setRecording(false)
    stopMonitor()
    const recorder = recorderRef.current
    if (recorder && recorder.state === "recording") {
      try {
        recorder.requestData()
      } catch {
        /* Safari may already flush on stop. */
      }
      recorder.stop()
    }
  }

  function onPickedFile(file: File | undefined) {
    if (!file) return
    const localUrl = URL.createObjectURL(file)
    const probe = document.createElement("audio")
    probe.preload = "metadata"
    probe.src = localUrl
    const beginUpload = (seconds: number) => {
      setPreviewUrl((current) => {
        if (current?.startsWith("blob:")) URL.revokeObjectURL(current)
        return localUrl
      })
      void upload(file, Math.max(1, seconds))
    }
    probe.onloadedmetadata = () => {
      const duration = Number.isFinite(probe.duration) ? Math.round(probe.duration) : 1
      beginUpload(duration)
    }
    probe.onerror = () => beginUpload(1)
  }

  async function upload(blob: Blob, seconds: number) {
    setUploading(true)
    onChange("")
    try {
      const form = new FormData()
      const extension = audioExtension(blob.type || (isIosDevice() ? "audio/mp4" : "audio/webm"))
      form.append("audio", blob, `speaking.${extension}`)
      form.append("seconds", String(seconds))
      const res = await fetch("/api/lms/reviewers/speaking-recordings", {
        method: "POST",
        credentials: "include",
        body: form,
      })
      const data = (await res.json().catch(() => ({}))) as { url?: string; seconds?: number; error?: string }
      if (!res.ok || !data.url) {
        throw new ApiError(data.error ?? "Could not save the recording", res.status)
      }
      onChange(JSON.stringify({ url: data.url, seconds: data.seconds ?? seconds }))
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not save the recording")
    } finally {
      setUploading(false)
    }
  }

  const seconds = saved?.seconds ?? (recording ? elapsed : 0)
  const playback = previewUrl || (saved ? assetUrl(saved.url) : "")

  return (
    <div className="mt-4 space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {recording ? (
          <Button type="button" variant="outline" onClick={stop}>
            Stop
          </Button>
        ) : (
          <>
            {recorderReady ? (
              <Button type="button" className="bg-[#FF4B1A] text-white hover:bg-[#e84314]" onClick={() => void start()} disabled={uploading}>
                {saved ? "Record again" : "Record"}
              </Button>
            ) : null}
            <Button type="button" variant="outline" onClick={() => fileRef.current?.click()} disabled={uploading}>
              Upload voice memo
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="audio/*,.m4a,.mp3,.wav,.webm,.ogg,.aac"
              capture="user"
              className="hidden"
              onChange={(event) => {
                onPickedFile(event.target.files?.[0])
                event.target.value = ""
              }}
            />
          </>
        )}
        <span className="text-sm tabular-nums text-slate-500">
          {formatTime(seconds)}
          <span className="text-slate-400"> · aim for {formatTime(goal)}</span>
        </span>
        {uploading ? <span className="text-xs text-slate-500">Saving recording…</span> : null}
      </div>
      {recording ? (
        <div className="flex h-16 items-end gap-1 rounded-xl bg-slate-950 px-3 py-2" aria-hidden>
          {levels.map((level, index) => (
            <span
              key={index}
              className="flex-1 rounded-full bg-[#FF4B1A] transition-[height] duration-75"
              style={{ height: `${Math.max(8, Math.round(level * 100))}%` }}
            />
          ))}
        </div>
      ) : null}
      {recording && elapsed >= 2 && !hearingVoice ? (
        <p className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-900 dark:border-amber-500/40 dark:bg-amber-950/30 dark:text-amber-100">
          Nothing is being recorded. Are you speaking? Move closer to the microphone, or check that the browser is using the right mic.
        </p>
      ) : null}
      {recording && hearingVoice ? (
        <p className="text-xs font-medium text-teal-700 dark:text-teal-300">Voice detected</p>
      ) : null}
      {playback ? <audio controls playsInline preload="metadata" src={playback} className="w-full" /> : null}
      <p className="text-xs text-slate-500">
        Record with your microphone. A trainer will assess the recording after you submit. There is no automatic score.
      </p>
    </div>
  )
}

function parseMulti(value: string | undefined): string[] {
  if (!value) return []
  return value
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
}

const accents: Record<
  Accent,
  {
    progress: string
    ring: string
    number: string
    submit: string
    radio: string
    check: string
    audioIcon: string
    focus: string
  }
> = {
  sky: {
    progress: "from-sky-400 to-teal-500",
    ring: "ring-sky-300/70",
    number: "bg-sky-700 text-sky-50",
    submit: "bg-sky-700 hover:bg-sky-800 shadow-sky-700/25",
    radio: "text-sky-700 border-slate-300",
    check: "data-[state=checked]:border-sky-700 data-[state=checked]:bg-sky-700",
    audioIcon: "bg-sky-700 text-sky-50",
    focus: "focus-visible:ring-sky-500",
  },
  indigo: {
    progress: "from-indigo-400 to-sky-500",
    ring: "ring-indigo-300/70",
    number: "bg-indigo-700 text-indigo-50",
    submit: "bg-indigo-700 hover:bg-indigo-800 shadow-indigo-700/25",
    radio: "text-indigo-700 border-slate-300",
    check: "data-[state=checked]:border-indigo-700 data-[state=checked]:bg-indigo-700",
    audioIcon: "bg-indigo-700 text-indigo-50",
    focus: "focus-visible:ring-indigo-500",
  },
  amber: {
    progress: "from-amber-400 to-orange-400",
    ring: "ring-amber-300/70",
    number: "bg-amber-700 text-amber-50",
    submit: "bg-amber-700 hover:bg-amber-800 shadow-amber-700/25",
    radio: "text-amber-700 border-slate-300",
    check: "data-[state=checked]:border-amber-700 data-[state=checked]:bg-amber-700",
    audioIcon: "bg-amber-700 text-amber-50",
    focus: "focus-visible:ring-amber-500",
  },
  rose: {
    progress: "from-rose-400 to-orange-400",
    ring: "ring-rose-300/70",
    number: "bg-rose-700 text-rose-50",
    submit: "bg-rose-700 hover:bg-rose-800 shadow-rose-700/25",
    radio: "text-rose-700 border-slate-300",
    check: "data-[state=checked]:border-rose-700 data-[state=checked]:bg-rose-700",
    audioIcon: "bg-rose-700 text-rose-50",
    focus: "focus-visible:ring-rose-500",
  },
  teal: {
    progress: "from-teal-400 to-cyan-500",
    ring: "ring-teal-300/70",
    number: "bg-teal-700 text-teal-50",
    submit: "bg-teal-700 hover:bg-teal-800 shadow-teal-700/25",
    radio: "text-teal-700 border-slate-300",
    check: "data-[state=checked]:border-teal-700 data-[state=checked]:bg-teal-700",
    audioIcon: "bg-teal-700 text-teal-50",
    focus: "focus-visible:ring-teal-500",
  },
}

const card =
  "rounded-2xl border border-slate-200/90 bg-white shadow-[0_10px_36px_-18px_rgba(15,55,70,0.28)] dark:border-border dark:bg-card dark:shadow-black/40"
const optionRow =
  "flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50/70 px-3 py-2.5 transition-colors hover:border-teal-300 hover:bg-teal-50/50 dark:border-border dark:bg-muted/40 dark:hover:border-teal-800 dark:hover:bg-teal-950/30"

/** Split mock prompts that use [[blank]] for inline answer fields. */
function splitMockBlank(prompt: string) {
  const marker = "[[blank]]"
  const idx = prompt.indexOf(marker)
  if (idx < 0) {
    return { preamble: prompt.trim(), suffix: "" }
  }
  return {
    preamble: prompt.slice(0, idx).trim(),
    suffix: prompt.slice(idx + marker.length).replace(/^\s+/, ""),
  }
}

/** Render mock exam copy with **bold** markers and clean spacing. */
function MockRichText({ text, className }: { text: string; className?: string }) {
  if (!text) return null
  const lines = text.split("\n")
  return (
    <div className={cn("space-y-3 text-[15px] leading-7 text-slate-800 dark:text-slate-100", className)}>
      {lines.map((line, lineIdx) => {
        const trimmed = line.trimEnd()
        if (!trimmed.trim()) {
          return <div key={`sp-${lineIdx}`} className="h-2" aria-hidden />
        }
        const parts = trimmed.split(/(\*\*[^*]+\*\*)/g).filter(Boolean)
        return (
          <p key={`ln-${lineIdx}`} className="m-0">
            {parts.map((part, partIdx) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <strong key={partIdx} className="font-bold text-slate-900 dark:text-white">
                    {part.slice(2, -2)}
                  </strong>
                )
              }
              return <span key={partIdx}>{part}</span>
            })}
          </p>
        )
      })}
    </div>
  )
}

export function ReviewerQuizTaker({ quiz, accent = "teal" }: ReviewerQuizTakerProps) {
  const a = accents[accent]
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [reviewMarked, setReviewMarked] = useState<Record<string, boolean>>({})
  const [activeQuestion, setActiveQuestion] = useState(0)
  const [submitting, setSubmitting] = useState(false)
  const [secondsLeft, setSecondsLeft] = useState<number | null>(
    quiz.time_limit_seconds ?? null,
  )
  const [result, setResult] = useState<{
    score: number | null
    passed: boolean
    pending_review?: boolean
    passing_score: number
    correct: number
    total: number
    band_score: number | null
  } | null>(null)
  const isMockExam = /mock test/i.test(`${quiz.title} ${quiz.category ?? ""}`)
  const isReadingMock =
    /reading/i.test(`${quiz.title} ${quiz.category ?? ""}`) &&
    isMockExam &&
    Boolean(quiz.passage_html?.trim())
  const isListeningMock1 =
    /listening\s*[—-]\s*mock test 1/i.test(quiz.title) && quiz.questions.length >= 38
  const isListeningMock2 = isListeningMock2Quiz(quiz.title, quiz.questions.length)
  const isListeningMock3 = isListeningMock3Quiz(quiz.title, quiz.questions.length)
  const isListeningMock4 = isListeningMock4Quiz(quiz.title, quiz.questions.length)
  const isListeningMock5 = isListeningMock5Quiz(quiz.title, quiz.questions.length)
  const isWritingMock1 = isWritingMock1Quiz(quiz.title, quiz.questions.length)
  const isWritingMock2 = isWritingMock2Quiz(quiz.title, quiz.questions.length)
  const isWritingMock3 = isWritingMock3Quiz(quiz.title, quiz.questions.length)
  const isWritingMock4 = isWritingMock4Quiz(quiz.title, quiz.questions.length)
  const isWritingMock5 = isWritingMock5Quiz(quiz.title, quiz.questions.length)
  const idsAt = (start: number, count: number) =>
    isListeningMock1
      ? (quiz.questions.slice(start, start + count).map((item) => item.id).filter(Boolean) as string[])
      : []
  const formIds = idsAt(0, 5)
  const mapIds = idsAt(8, 4)
  const facilitiesIds = idsAt(12, 6)
  const tableIds = idsAt(18, 5)
  const shortIds = idsAt(23, 4)
  const mc30Id = idsAt(27, 1)[0]
  const mc3134Ids = idsAt(28, 4)
  const oilIds = idsAt(32, 5)
  const q40Id = idsAt(37, 1)[0]
  const mock2 = isListeningMock2 ? listeningMock2Ids(quiz.questions) : null
  const mock3Ids = isListeningMock3 ? listeningMock3Ids(quiz.questions) : []
  const mock4Ids = isListeningMock4 ? listeningMock4Ids(quiz.questions) : []
  const mock5Ids = isListeningMock5 ? listeningMock5Ids(quiz.questions) : []
  const writing1Ids = isWritingMock1 ? writingMock1Ids(quiz.questions) : []
  const writing2Ids = isWritingMock2 ? writingMock2Ids(quiz.questions) : []
  const writing3Ids = isWritingMock3 ? writingMock3Ids(quiz.questions) : []
  const writing4Ids = isWritingMock4 ? writingMock4Ids(quiz.questions) : []
  const writing5Ids = isWritingMock5 ? writingMock5Ids(quiz.questions) : []
  const speakingTest = speakingMockNumber(quiz.title, quiz.questions.length)
  const speakingIds = speakingTest ? speakingMockIds(quiz.questions) : []
  const paperQuestionIdSet = new Set(
    [
      ...formIds,
      ...mapIds,
      ...facilitiesIds,
      ...tableIds,
      ...shortIds,
      ...(mc30Id ? [mc30Id] : []),
      ...mc3134Ids,
      ...oilIds,
      ...(q40Id ? [q40Id] : []),
      ...(mock2
        ? [
            ...mock2.mcIds,
            ...mock2.q7Ids,
            ...mock2.q11Ids,
            ...mock2.q16Ids,
            ...mock2.q21Ids,
            ...mock2.q27Ids,
            ...mock2.q31Ids,
            ...mock2.q34Ids,
          ]
        : []),
      ...mock3Ids,
      ...mock4Ids,
      ...mock5Ids,
      ...writing1Ids,
      ...writing2Ids,
      ...writing3Ids,
      ...writing4Ids,
      ...writing5Ids,
      ...speakingIds,
    ].filter(Boolean),
  )
  const questionRefs = useRef<Array<HTMLDivElement | null>>([])

  const answersRef = useRef(answers)
  const submittingRef = useRef(submitting)
  const resultRef = useRef(result)
  answersRef.current = answers
  submittingRef.current = submitting
  resultRef.current = result

  const answeredCount = quiz.questions.filter((q) => {
    const ans = answers[q.id]
    if (!ans?.trim()) return false
    if (q.question_type === "multi_select" && parseMulti(ans).length === 0) return false
    return true
  }).length
  const progress = quiz.questions.length
    ? Math.round((answeredCount / quiz.questions.length) * 100)
    : 0

  async function submitAnswers(force = false) {
    if (submittingRef.current || resultRef.current) return
    const currentAnswers = answersRef.current
    if (!force) {
      const unanswered = quiz.questions.filter((q) => {
        const ans = currentAnswers[q.id]
        if (!ans?.trim()) return true
        if (q.question_type === "multi_select" && parseMulti(ans).length === 0) return true
        return false
      })
      if (unanswered.length > 0) {
        toast.error("Please answer all questions")
        return
      }
    }

    setSubmitting(true)
    try {
      const res = await apiPost<{
        score: number | null
        passed: boolean
        pending_review?: boolean
        passing_score: number
        correct: number
        total: number
        band_score: number | null
      }>(`/reviewers/public/quizzes/${quiz.id}/submit`, { answers: currentAnswers })
      setResult(res)
      if (res.pending_review) toast.success("Recording submitted for review")
      else if (res.passed) toast.success("Quiz passed!")
      else toast.error(`Score ${res.score}% — need ${res.passing_score}% to pass`)
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not submit quiz")
    } finally {
      setSubmitting(false)
    }
  }

  useEffect(() => {
    if (secondsLeft == null || result) return
    if (secondsLeft <= 0) {
      void submitAnswers(true)
      return
    }
    const id = window.setTimeout(() => setSecondsLeft((s) => (s == null ? s : s - 1)), 1000)
    return () => window.clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- timer tick only
  }, [secondsLeft, result])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    await submitAnswers(false)
  }

  function setMultiAnswer(questionId: string, optionId: string, checked: boolean) {
    setAnswers((prev) => {
      const current = parseMulti(prev[questionId])
      const next = checked
        ? [...new Set([...current, optionId])]
        : current.filter((id) => id !== optionId)
      return { ...prev, [questionId]: next.join(",") }
    })
  }

  if (result) {
    return (
      <div
        className={cn(
          card,
          "relative overflow-hidden px-6 py-12 text-center sm:px-10",
          "animate-in fade-in zoom-in-95 duration-400",
        )}
      >
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-1.5",
            result.pending_review ? "bg-[#FF4B1A]" : result.passed ? "bg-teal-500" : "bg-rose-500",
          )}
          aria-hidden
        />
        <div
          className={cn(
            "pointer-events-none absolute -right-10 top-0 h-40 w-40 rounded-full blur-2xl",
            result.pending_review
              ? "bg-orange-100 dark:bg-orange-950/30"
              : result.passed
                ? "bg-teal-100 dark:bg-teal-500/20"
                : "bg-rose-100 dark:bg-rose-500/20",
          )}
          aria-hidden
        />
        {result.pending_review ? (
          <HiHeadphones className="mx-auto h-14 w-14 text-[#FF4B1A]" />
        ) : result.passed ? (
          <HiTick className="mx-auto h-14 w-14 text-teal-600" />
        ) : (
          <HiCancel className="mx-auto h-14 w-14 text-rose-500" />
        )}
        <p className="mt-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
          {result.pending_review ? "Submitted for review" : result.passed ? "Session passed" : "Keep practicing"}
        </p>
        {result.pending_review ? (
          <p className="mx-auto mt-4 max-w-md text-base leading-7 text-slate-700 dark:text-slate-200">
            Your recording was received. A trainer will assess it. There is no score yet.
          </p>
        ) : (
          <>
            <p className="mt-3 text-5xl font-semibold tracking-tight text-slate-900 dark:text-white">
              {result.score}%
            </p>
            {result.band_score != null ? (
              <p className="mt-2 inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-4 py-1.5 text-sm font-semibold text-teal-800 dark:border-teal-800 dark:bg-teal-950/50 dark:text-teal-200">
                Practice band {Number(result.band_score).toFixed(1)}
              </p>
            ) : null}
            {quiz.exam_type === "IELTS" && result.passed ? (
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                Signed-in passes count toward your{" "}
                <Link href="/ielts#certificate" className="font-semibold text-[#FF4B1A] hover:underline">
                  certificate of completion
                </Link>
                .
              </p>
            ) : null}
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
              {result.correct} of {result.total} correct · Pass mark {result.passing_score}%
            </p>
          </>
        )}
        <Button
          className="mt-8 h-11 rounded-full bg-slate-900 px-8 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          onClick={() => {
            setResult(null)
            setAnswers({})
            setReviewMarked({})
            setActiveQuestion(0)
            setSecondsLeft(quiz.time_limit_seconds ?? null)
          }}
        >
          <HiRotateClockwise className="mr-2 h-4 w-4" />
          Try again
        </Button>
      </div>
    )
  }

  const hasPassage = Boolean(quiz.passage_html?.trim())
  const hasAudio = Boolean(quiz.audio_url?.trim())
  const urgent = secondsLeft != null && secondsLeft <= 60
  // Public practice assets live under /media and /ielts-academic — do not proxy via /api/lms.
  const audioSrc = (() => {
    const raw = quiz.audio_url?.trim() ?? ""
    if (!raw) return ""
    if (
      raw.startsWith("http://") ||
      raw.startsWith("https://") ||
      raw.startsWith("/media/") ||
      raw.startsWith("/ielts-academic/")
    ) {
      return raw
    }
    return assetUrl(raw)
  })()

  function isAnswered(questionId: string | undefined, type: string) {
    if (!questionId) return false
    const ans = answers[questionId]
    if (!ans?.trim()) return false
    if (type === "multi_select" && parseMulti(ans).length === 0) return false
    return true
  }

  function scrollToQuestion(idx: number) {
    setActiveQuestion(idx)
    questionRefs.current[idx]?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  if (isReadingMock) {
    const { examTitle, passages } = parseReadingDocument(quiz.passage_html ?? "")
    const groups = groupReadingQuestions(quiz.questions)
    const byPassage: Record<1 | 2 | 3, typeof groups> = { 1: [], 2: [], 3: [] }
    const unassigned: typeof groups = []
    for (const group of groups) {
      const range = passageRangeForGroup(group.title, group.questions[0]?.number)
      if (range) byPassage[range].push(group)
      else unassigned.push(group)
    }

    return (
      <div className="space-y-6">
        <div className="sticky top-[4.5rem] z-20 space-y-2 bg-[#f7f8fa]/95 pb-2 backdrop-blur-sm">
          {secondsLeft != null ? (
            <div
              className={cn(
                "flex items-center justify-between border px-4 py-2.5 text-sm",
                urgent
                  ? "border-rose-300 bg-rose-50 text-rose-800"
                  : "border-slate-200 bg-white text-slate-700",
              )}
            >
              <span className="inline-flex items-center gap-2 font-medium">
                <HiClock className={cn("h-4 w-4", urgent && "animate-pulse")} />
                Time remaining
              </span>
              <span className="font-mono text-base font-semibold tracking-wider">
                {formatTime(secondsLeft)}
              </span>
            </div>
          ) : null}

          <div className="border border-slate-200 bg-white px-3 py-3 sm:px-4">
            <div className="flex flex-wrap justify-center gap-x-3 gap-y-1.5 sm:gap-x-4">
              {quiz.questions.map((q, idx) => {
                const answered = isAnswered(q.id, q.question_type)
                const flagged = Boolean(q.id && reviewMarked[q.id])
                return (
                  <button
                    key={q.id ?? idx}
                    type="button"
                    onClick={() => scrollToQuestion(idx)}
                    className={cn(
                      "min-w-[1.1rem] text-sm font-medium tabular-nums transition-colors",
                      activeQuestion === idx && "underline decoration-2 underline-offset-4",
                      flagged
                        ? "text-amber-600"
                        : answered
                          ? "text-sky-600"
                          : "text-slate-500 hover:text-[#1e1b4b]",
                    )}
                    aria-label={`Question ${idx + 1}`}
                  >
                    {idx + 1}
                  </button>
                )
              })}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                Review
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-flex h-3.5 w-3.5 items-center justify-center rounded-full border border-sky-500 text-[8px] text-sky-600">
                  ↻
                </span>
                Answered
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-14 pb-8">
          {examTitle ? <ReadingExamTitle title={examTitle} /> : null}
          {([1, 2, 3] as const).map((n) => {
            const block = passages.find((p) => p.number === n)
            const sectionGroups = byPassage[n]
            if (!block && sectionGroups.length === 0) return null
            // Paper order (e.g. Mock 4): matching-headings before the passage body.
            const preGroups = sectionGroups.filter((g) =>
              /matching headings/i.test(g.title),
            )
            const postGroups = sectionGroups.filter(
              (g) => !/matching headings/i.test(g.title),
            )
            const renderGroup = (group: (typeof sectionGroups)[number]) => (
              <ReadingQuestionGroupView
                key={group.key}
                group={group}
                answers={answers}
                flagged={reviewMarked}
                activeIndex={activeQuestion}
                onAnswer={(id, value) =>
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }
                onFocus={setActiveQuestion}
                onToggleReview={(id) =>
                  setReviewMarked((prev) => ({ ...prev, [id]: !prev[id] }))
                }
                inputRef={(index, el) => {
                  questionRefs.current[index] = el
                }}
              />
            )
            return (
              <div key={n} className="space-y-10">
                {preGroups.length > 0 && block ? (
                  <>
                    <ReadingPassageBanner block={block} />
                    {preGroups.map(renderGroup)}
                    <ReadingPassageBody block={block} />
                    {postGroups.map(renderGroup)}
                  </>
                ) : (
                  <>
                    {block ? <ReadingPassageView block={block} /> : null}
                    {sectionGroups.map(renderGroup)}
                  </>
                )}
              </div>
            )
          })}

          {unassigned.map((group) => (
            <ReadingQuestionGroupView
              key={group.key}
              group={group}
              answers={answers}
              flagged={reviewMarked}
              activeIndex={activeQuestion}
              onAnswer={(id, value) => setAnswers((prev) => ({ ...prev, [id]: value }))}
              onFocus={setActiveQuestion}
              onToggleReview={(id) =>
                setReviewMarked((prev) => ({ ...prev, [id]: !prev[id] }))
              }
              inputRef={(index, el) => {
                questionRefs.current[index] = el
              }}
            />
          ))}

          <Button
            type="submit"
            disabled={submitting}
            className="h-12 w-full rounded-full bg-[#1e1b4b] text-base font-semibold text-white hover:bg-[#16143d]"
          >
            {submitting ? "Submitting…" : "Submit answers"}
          </Button>
        </form>

        <ReadingProgressFab
          progress={progress}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        />
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <div className="sticky top-[4.5rem] z-20 space-y-3">
        {secondsLeft != null ? (
          <div
            className={cn(
              "flex items-center justify-between rounded-2xl border px-4 py-3 shadow-sm backdrop-blur-md transition-colors",
              urgent
                ? "border-rose-300 bg-rose-50/95 text-rose-800 dark:border-rose-800 dark:bg-rose-950/70 dark:text-rose-200"
                : "border-slate-200/90 bg-white/90 text-slate-700 dark:border-border dark:bg-card/90 dark:text-slate-200",
            )}
          >
            <span className="inline-flex items-center gap-2 text-sm font-medium">
              <HiClock className={cn("h-4 w-4", urgent && "animate-pulse")} />
              Time remaining
            </span>
            <span className="font-mono text-lg font-semibold tracking-wider">
              {formatTime(secondsLeft)}
            </span>
          </div>
        ) : null}

        {hasAudio ? (
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg dark:border-slate-700">
            <div className="flex items-center gap-2 border-b border-slate-700/80 px-4 py-2.5">
              <HiHeadphones className="h-4 w-4 text-sky-300" />
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-200">
                Listening audio
              </p>
              <HiVolumeHigh className="ml-auto h-3.5 w-3.5 text-slate-400" />
            </div>
            <div className="px-3 py-3 sm:px-4">
              <audio controls className="w-full" src={audioSrc} preload="metadata">
                Your browser does not support audio.
              </audio>
            </div>
          </div>
        ) : null}

        <div className="rounded-2xl border border-slate-200/90 bg-white/95 px-4 py-3 shadow-sm backdrop-blur-md dark:border-border dark:bg-card/95">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-amber-500" />
                Review
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full border-2 border-teal-500" />
                Answered
              </span>
            </div>
            <span className="font-medium text-slate-700 dark:text-slate-200">
              {answeredCount}/{quiz.questions.length} · {progress}%
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {quiz.questions.map((q, idx) => {
              const answered = isAnswered(q.id, q.question_type)
              const flagged = Boolean(q.id && reviewMarked[q.id])
              return (
                <button
                  key={q.id ?? idx}
                  type="button"
                  onClick={() => scrollToQuestion(idx)}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-full border text-[11px] font-semibold transition-colors",
                    activeQuestion === idx && "ring-2 ring-slate-400 ring-offset-1 dark:ring-offset-background",
                    flagged
                      ? "border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                      : answered
                        ? "border-teal-500 bg-teal-50 text-teal-800 dark:bg-teal-950/40 dark:text-teal-200"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-400 dark:border-border dark:bg-card dark:text-slate-300",
                  )}
                  aria-label={`Question ${idx + 1}`}
                >
                  {idx + 1}
                </button>
              )
            })}
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100 dark:bg-muted">
            <div
              className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-300", a.progress)}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      <div className={hasPassage ? "grid gap-5 lg:grid-cols-2 lg:items-start" : undefined}>
        {hasPassage ? (
          <aside
            className={cn(
              card,
              "border-indigo-100 bg-gradient-to-b from-indigo-50/40 to-white p-5 lg:sticky lg:top-44 lg:max-h-[calc(100vh-12rem)] lg:overflow-y-auto dark:border-indigo-900/40 dark:from-indigo-950/30 dark:to-card",
            )}
          >
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-indigo-600 dark:text-indigo-300">
              Reading passage
            </p>
            <div className="whitespace-pre-wrap text-[15px] leading-7 text-slate-700 dark:text-slate-200">
              {quiz.passage_html}
            </div>
          </aside>
        ) : null}

        <form onSubmit={handleSubmit} className="space-y-4">
          {isWritingMock1 && writing1Ids.length >= 2 ? (
            <WritingMock1Paper
              questions={quiz.questions}
              answers={answers}
              onAnswer={(id, value) => setAnswers((prev) => ({ ...prev, [id]: value }))}
              onFocus={setActiveQuestion}
              inputRef={(index, el) => {
                questionRefs.current[index] = el
              }}
            />
          ) : null}

          {isWritingMock2 && writing2Ids.length >= 2 ? (
            <WritingMock2Paper
              questions={quiz.questions}
              answers={answers}
              onAnswer={(id, value) => setAnswers((prev) => ({ ...prev, [id]: value }))}
              onFocus={setActiveQuestion}
              inputRef={(index, el) => {
                questionRefs.current[index] = el
              }}
            />
          ) : null}

          {isWritingMock3 && writing3Ids.length >= 2 ? (
            <WritingMock3Paper
              questions={quiz.questions}
              answers={answers}
              onAnswer={(id, value) => setAnswers((prev) => ({ ...prev, [id]: value }))}
              onFocus={setActiveQuestion}
              inputRef={(index, el) => {
                questionRefs.current[index] = el
              }}
            />
          ) : null}

          {isWritingMock4 && writing4Ids.length >= 2 ? (
            <WritingMock4Paper
              questions={quiz.questions}
              answers={answers}
              onAnswer={(id, value) => setAnswers((prev) => ({ ...prev, [id]: value }))}
              onFocus={setActiveQuestion}
              inputRef={(index, el) => {
                questionRefs.current[index] = el
              }}
            />
          ) : null}

          {isWritingMock5 && writing5Ids.length >= 2 ? (
            <WritingMock5Paper
              questions={quiz.questions}
              answers={answers}
              onAnswer={(id, value) => setAnswers((prev) => ({ ...prev, [id]: value }))}
              onFocus={setActiveQuestion}
              inputRef={(index, el) => {
                questionRefs.current[index] = el
              }}
            />
          ) : null}

          {speakingTest >= 1 && speakingIds.length >= 3 ? (
            <SpeakingMockPaper
              test={speakingTest as 1 | 2 | 3 | 4 | 5}
              onFocus={setActiveQuestion}
              inputRef={(index, el) => {
                questionRefs.current[index] = el
              }}
              renderAudio={(index) => {
                const question = quiz.questions[index]
                if (!question?.id) return null
                const fromOption = Number.parseInt(question.correct_option_id ?? "", 10)
                const minimum = question.minimum_seconds ?? (Number.isFinite(fromOption) ? fromOption : 60)
                return (
                  <AudioResponse
                    minimum={minimum}
                    value={answers[question.id] ?? ""}
                    onChange={(value) =>
                      setAnswers((prev) => ({ ...prev, [question.id]: value }))
                    }
                  />
                )
              }}
            />
          ) : null}

          {isListeningMock5 && mock5Ids.length >= 40 ? (
            <ListeningMock5Paper
              questions={quiz.questions}
              answers={answers}
              onAnswer={(id, value) => setAnswers((prev) => ({ ...prev, [id]: value }))}
              onFocus={setActiveQuestion}
              inputRef={(index, el) => {
                questionRefs.current[index] = el
              }}
            />
          ) : null}

          {isListeningMock4 && mock4Ids.length >= 40 ? (
            <ListeningMock4Paper
              questions={quiz.questions}
              answers={answers}
              onAnswer={(id, value) => setAnswers((prev) => ({ ...prev, [id]: value }))}
              onFocus={setActiveQuestion}
              inputRef={(index, el) => {
                questionRefs.current[index] = el
              }}
            />
          ) : null}

          {isListeningMock3 && mock3Ids.length >= 40 ? (
            <ListeningMock3Paper
              questions={quiz.questions}
              answers={answers}
              onAnswer={(id, value) => setAnswers((prev) => ({ ...prev, [id]: value }))}
              onFocus={setActiveQuestion}
              inputRef={(index, el) => {
                questionRefs.current[index] = el
              }}
            />
          ) : null}

          {isListeningMock2 && mock2 && mock2.mcIds.length === 6 ? (
            <div
              ref={(el) => {
                for (let i = 0; i < 6; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningMock2Section1Mc
                questions={mock2.mcIds.map((id, i) => {
                  const raw = quiz.questions[i]
                  return {
                    id,
                    number: i + 1,
                    prompt: cleanListeningMock2McPrompt(raw?.prompt ?? "", i + 1),
                    options: raw?.options ?? [],
                    value: answers[id] ?? "",
                  }
                })}
                onChange={(questionId, value) =>
                  setAnswers((prev) => ({ ...prev, [questionId]: value }))
                }
                onFocus={(questionId) => {
                  const idx = mock2.mcIds.indexOf(questionId)
                  if (idx >= 0) setActiveQuestion(idx)
                }}
              />
            </div>
          ) : null}

          {isListeningMock2 && mock2 && mock2.q7Ids.length === 4 ? (
            <div
              ref={(el) => {
                for (let i = 6; i < 10; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningMock2Q7to10
                values={[
                  answers[mock2.q7Ids[0]!] ?? "",
                  answers[mock2.q7Ids[1]!] ?? "",
                  answers[mock2.q7Ids[2]!] ?? "",
                  answers[mock2.q7Ids[3]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = mock2.q7Ids[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(6 + blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock2 && mock2 && mock2.q11Ids.length === 5 ? (
            <div
              ref={(el) => {
                for (let i = 10; i < 15; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningMock2Q11to15
                values={[
                  answers[mock2.q11Ids[0]!] ?? "",
                  answers[mock2.q11Ids[1]!] ?? "",
                  answers[mock2.q11Ids[2]!] ?? "",
                  answers[mock2.q11Ids[3]!] ?? "",
                  answers[mock2.q11Ids[4]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = mock2.q11Ids[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(10 + blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock2 && mock2 && mock2.q16Ids.length === 5 ? (
            <div
              ref={(el) => {
                for (let i = 15; i < 20; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningMock2Q16to20
                values={[
                  answers[mock2.q16Ids[0]!] ?? "",
                  answers[mock2.q16Ids[1]!] ?? "",
                  answers[mock2.q16Ids[2]!] ?? "",
                  answers[mock2.q16Ids[3]!] ?? "",
                  answers[mock2.q16Ids[4]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = mock2.q16Ids[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(15 + blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock2 && mock2 && mock2.q21Ids.length === 6 ? (
            <div
              ref={(el) => {
                for (let i = 20; i < 26; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningMock2Q21to26
                values={[
                  answers[mock2.q21Ids[0]!] ?? "",
                  answers[mock2.q21Ids[1]!] ?? "",
                  answers[mock2.q21Ids[2]!] ?? "",
                  answers[mock2.q21Ids[3]!] ?? "",
                  answers[mock2.q21Ids[4]!] ?? "",
                  answers[mock2.q21Ids[5]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = mock2.q21Ids[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(20 + blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock2 && mock2 && mock2.q27Ids.length === 4 ? (
            <div
              ref={(el) => {
                for (let i = 26; i < 30; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningMock2Q27to30
                values={[
                  answers[mock2.q27Ids[0]!] ?? "",
                  answers[mock2.q27Ids[1]!] ?? "",
                  answers[mock2.q27Ids[2]!] ?? "",
                  answers[mock2.q27Ids[3]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = mock2.q27Ids[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(26 + blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock2 && mock2 && mock2.q31Ids.length === 3 ? (
            <div
              ref={(el) => {
                for (let i = 30; i < 33; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningMock2Q31to33
                values={[
                  answers[mock2.q31Ids[0]!] ?? "",
                  answers[mock2.q31Ids[1]!] ?? "",
                  answers[mock2.q31Ids[2]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = mock2.q31Ids[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(30 + blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock2 && mock2 && mock2.q34Ids.length === 7 ? (
            <div
              ref={(el) => {
                for (let i = 33; i < 40; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningMock2Q34to40
                values={[
                  answers[mock2.q34Ids[0]!] ?? "",
                  answers[mock2.q34Ids[1]!] ?? "",
                  answers[mock2.q34Ids[2]!] ?? "",
                  answers[mock2.q34Ids[3]!] ?? "",
                  answers[mock2.q34Ids[4]!] ?? "",
                  answers[mock2.q34Ids[5]!] ?? "",
                  answers[mock2.q34Ids[6]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = mock2.q34Ids[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(33 + blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock1 && formIds.length === 5 ? (
            <div
              ref={(el) => {
                for (let i = 0; i < 5; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningLostPropertyForm
                values={[
                  answers[formIds[0]!] ?? "",
                  answers[formIds[1]!] ?? "",
                  answers[formIds[2]!] ?? "",
                  answers[formIds[3]!] ?? "",
                  answers[formIds[4]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = formIds[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock1 && mapIds.length === 4 ? (
            <div
              ref={(el) => {
                for (let i = 8; i < 12; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningCampusMap
                values={[
                  answers[mapIds[0]!] ?? "",
                  answers[mapIds[1]!] ?? "",
                  answers[mapIds[2]!] ?? "",
                  answers[mapIds[3]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = mapIds[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(8 + blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock1 && facilitiesIds.length === 6 ? (
            <div
              ref={(el) => {
                for (let i = 12; i < 18; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningStudentFacilitiesNotes
                values={[
                  answers[facilitiesIds[0]!] ?? "",
                  answers[facilitiesIds[1]!] ?? "",
                  answers[facilitiesIds[2]!] ?? "",
                  answers[facilitiesIds[3]!] ?? "",
                  answers[facilitiesIds[4]!] ?? "",
                  answers[facilitiesIds[5]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = facilitiesIds[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(12 + blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock1 && tableIds.length === 5 ? (
            <div
              ref={(el) => {
                for (let i = 18; i < 23; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningJohnJaneTable
                values={[
                  answers[tableIds[0]!] ?? "",
                  answers[tableIds[1]!] ?? "",
                  answers[tableIds[2]!] ?? "",
                  answers[tableIds[3]!] ?? "",
                  answers[tableIds[4]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = tableIds[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(18 + blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock1 && shortIds.length === 4 ? (
            <div
              ref={(el) => {
                for (let i = 23; i < 27; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningShortAnswers2629
                values={[
                  answers[shortIds[0]!] ?? "",
                  answers[shortIds[1]!] ?? "",
                  answers[shortIds[2]!] ?? "",
                  answers[shortIds[3]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = shortIds[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(23 + blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock1 && mc30Id ? (
            <div
              ref={(el) => {
                questionRefs.current[27] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningMcSection3134
                subtitle="Question 30"
                instruction="Choose the correct letter A – C."
                questions={[
                  {
                    id: mc30Id,
                    number: 30,
                    prompt:
                      quiz.questions[27]?.prompt.replace(/^Question 30\s*/i, "").trim() ||
                      "Where will John and Jane meet up later that day?",
                    options: quiz.questions[27]?.options ?? [],
                    value: answers[mc30Id] ?? "",
                  },
                ]}
                onChange={(questionId, value) =>
                  setAnswers((prev) => ({ ...prev, [questionId]: value }))
                }
                onFocus={() => setActiveQuestion(27)}
              />
            </div>
          ) : null}

          {isListeningMock1 && mc3134Ids.length === 4 ? (
            <div
              ref={(el) => {
                for (let i = 28; i < 32; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningMcSection3134
                title="SECTION 4 Questions 31 – 40"
                subtitle="Questions 31 – 34"
                instruction="Choose the correct letters A – C."
                questions={mc3134Ids.map((id, i) => {
                  const raw = quiz.questions[28 + i]
                  const prompt =
                    raw?.prompt
                      .replace(/^SECTION 4[^\n]*\n?/i, "")
                      .replace(/^\d+\.\s*/, "")
                      .trim() || `Question ${31 + i}`
                  return {
                    id,
                    number: 31 + i,
                    prompt,
                    options: raw?.options ?? [],
                    value: answers[id] ?? "",
                  }
                })}
                onChange={(questionId, value) =>
                  setAnswers((prev) => ({ ...prev, [questionId]: value }))
                }
                onFocus={(questionId) => {
                  const idx = mc3134Ids.indexOf(questionId)
                  if (idx >= 0) setActiveQuestion(28 + idx)
                }}
              />
            </div>
          ) : null}

          {isListeningMock1 && oilIds.length === 5 ? (
            <div
              ref={(el) => {
                for (let i = 32; i < 37; i++) questionRefs.current[i] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningOilTechniquesTable
                values={[
                  answers[oilIds[0]!] ?? "",
                  answers[oilIds[1]!] ?? "",
                  answers[oilIds[2]!] ?? "",
                  answers[oilIds[3]!] ?? "",
                  answers[oilIds[4]!] ?? "",
                ]}
                onChange={(blankIdx, value) => {
                  const id = oilIds[blankIdx]
                  if (!id) return
                  setAnswers((prev) => ({ ...prev, [id]: value }))
                }}
                onFocusBlank={(blankIdx) => setActiveQuestion(32 + blankIdx)}
              />
            </div>
          ) : null}

          {isListeningMock1 && q40Id ? (
            <div
              ref={(el) => {
                questionRefs.current[37] = el
              }}
              className="scroll-mt-56"
            >
              <ListeningQuestion40
                value={answers[q40Id] ?? ""}
                onChange={(value) => setAnswers((prev) => ({ ...prev, [q40Id]: value }))}
                onFocus={() => setActiveQuestion(37)}
              />
            </div>
          ) : null}

          {quiz.questions.map((q, idx) => {
            if (q.id && paperQuestionIdSet.has(q.id)) return null
            const optionLooksMath = q.options.every((o) =>
              /[/\\^()]|^\d|MATH|dfrac|frac/.test(o.text),
            )
            const answered = isAnswered(q.id, q.question_type)
            const flagged = Boolean(q.id && reviewMarked[q.id])
            const mockBlank =
              isMockExam && q.question_type === "fill_blank" ? splitMockBlank(q.prompt) : null
            return (
              <div
                key={q.id ?? idx}
                ref={(el) => {
                  questionRefs.current[idx] = el
                }}
                className={cn(
                  "relative scroll-mt-56 transition-shadow",
                  mockBlank
                    ? "space-y-5 bg-transparent p-0 shadow-none"
                    : cn(card, "p-5"),
                  !mockBlank && answered && cn("ring-2", a.ring),
                  !mockBlank && flagged && "ring-2 ring-amber-400/80",
                )}
              >
                {!mockBlank ? (
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <span
                      className={cn(
                        "inline-flex h-7 min-w-7 items-center justify-center rounded-lg px-2 text-xs font-bold",
                        a.number,
                      )}
                    >
                      {idx + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          q.id &&
                          setReviewMarked((prev) => ({
                            ...prev,
                            [q.id!]: !prev[q.id!],
                          }))
                        }
                        className={cn(
                          "rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide transition-colors",
                          flagged
                            ? "border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
                            : "border-slate-200 text-slate-500 hover:border-amber-400 hover:text-amber-700 dark:border-border",
                        )}
                      >
                        {flagged ? "Reviewing" : "Mark review"}
                      </button>
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-slate-500 dark:bg-muted dark:text-slate-400">
                        {q.question_type.replace("_", " ")}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() =>
                        q.id &&
                        setReviewMarked((prev) => ({
                          ...prev,
                          [q.id!]: !prev[q.id!],
                        }))
                      }
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide transition-colors",
                        flagged
                          ? "border-amber-500 bg-amber-50 text-amber-800 dark:bg-amber-950/50 dark:text-amber-200"
                          : "border-transparent text-slate-400 hover:border-amber-400 hover:text-amber-700",
                      )}
                    >
                      {flagged ? "Reviewing" : "Mark review"}
                    </button>
                  </div>
                )}

                {mockBlank ? (
                  <>
                    {mockBlank.preamble ? <MockRichText text={mockBlank.preamble} /> : null}
                    <div
                      className={cn(
                        "rounded-xl border border-slate-200 bg-white px-4 py-4 dark:border-border dark:bg-card",
                        answered && "border-teal-400",
                        flagged && "border-amber-400",
                      )}
                    >
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-2 text-[15px] leading-7 text-slate-800 dark:text-slate-100">
                        <span className="font-medium text-slate-700 dark:text-slate-200">
                          ({idx + 1})
                        </span>
                        <Input
                          value={q.id ? answers[q.id] ?? "" : ""}
                          onChange={(e) =>
                            q.id && setAnswers((prev) => ({ ...prev, [q.id!]: e.target.value }))
                          }
                          onFocus={() => setActiveQuestion(idx)}
                          className={cn(
                            "h-9 w-[11rem] border-slate-300 bg-white px-2.5 text-[15px] shadow-none dark:border-border dark:bg-background sm:w-[14rem]",
                            a.focus,
                          )}
                          aria-label={`Answer ${idx + 1}`}
                        />
                        {mockBlank.suffix ? (
                          <span className="text-[15px] text-slate-800 dark:text-slate-100">
                            {mockBlank.suffix}
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </>
                ) : (
                  <p className="whitespace-pre-wrap text-[15px] leading-relaxed text-slate-800 dark:text-slate-100">
                    <MathText
                      text={q.prompt}
                      asMathBlock={/\[\[MATH\]\]|\\dfrac|\\left/.test(q.prompt)}
                    />
                  </p>
                )}

                {q.question_type === "audio_response" ? (
                  <AudioResponse
                    minimum={q.minimum_seconds ?? Number.parseInt(q.correct_option_id ?? "", 10)}
                    value={q.id ? answers[q.id] ?? "" : ""}
                    onChange={(next) => q.id && setAnswers((prev) => ({ ...prev, [q.id!]: next }))}
                  />
                ) : q.question_type === "written_response" ? (
                  <WrittenResponse
                    value={q.id ? answers[q.id] ?? "" : ""}
                    minimum={q.minimum_words ?? Number.parseInt(q.correct_option_id ?? "", 10)}
                    onChange={(value) =>
                      q.id && setAnswers((prev) => ({ ...prev, [q.id!]: value }))
                    }
                  />
                ) : q.question_type === "fill_blank" ? (
                  mockBlank ? null : (
                    <div className="mt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-semibold text-slate-500">({idx + 1})</span>
                        <Input
                          value={q.id ? answers[q.id] ?? "" : ""}
                          onChange={(e) =>
                            q.id && setAnswers((prev) => ({ ...prev, [q.id!]: e.target.value }))
                          }
                          onFocus={() => setActiveQuestion(idx)}
                          placeholder="Type your answer"
                          className={cn(
                            "max-w-md border-slate-300 bg-white placeholder:text-slate-400 dark:border-border dark:bg-background",
                            a.focus,
                          )}
                        />
                      </div>
                    </div>
                  )
                ) : q.question_type === "multi_select" ? (
                  <div className="mt-4 space-y-2">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Select all that apply</p>
                    {q.options.map((opt) => {
                      const selected = parseMulti(q.id ? answers[q.id] : undefined)
                      const checked = selected.includes(opt.id)
                      return (
                        <div key={opt.id} className={optionRow}>
                          <Checkbox
                            id={`${q.id}-${opt.id}`}
                            checked={checked}
                            onCheckedChange={(v) =>
                              q.id && setMultiAnswer(q.id, opt.id, v === true)
                            }
                            className={cn("mt-0.5 border-slate-300", a.check)}
                          />
                          <Label
                            htmlFor={`${q.id}-${opt.id}`}
                            className="flex flex-1 cursor-pointer items-center gap-1.5 font-normal leading-relaxed text-slate-700 dark:text-slate-200"
                          >
                            <span className="font-semibold uppercase text-slate-400">
                              {opt.id}.
                            </span>
                            <MathText text={opt.text} asMathBlock={optionLooksMath} />
                          </Label>
                        </div>
                      )
                    })}
                  </div>
                ) : (
                  <RadioGroup
                    className="mt-4 space-y-2"
                    value={q.id ? answers[q.id] : undefined}
                    onValueChange={(v) =>
                      q.id && setAnswers((prev) => ({ ...prev, [q.id!]: v }))
                    }
                  >
                    {q.options.map((opt) => (
                      <div key={opt.id} className={optionRow}>
                        <RadioGroupItem
                          value={opt.id}
                          id={`${q.id}-${opt.id}`}
                          className={cn("mt-0.5", a.radio)}
                        />
                        <Label
                          htmlFor={`${q.id}-${opt.id}`}
                          className="flex flex-1 cursor-pointer items-center gap-1.5 font-normal leading-relaxed text-slate-700 dark:text-slate-200"
                        >
                          <span className="font-semibold uppercase text-slate-400">
                            {opt.id}.
                          </span>
                          <MathText text={opt.text} asMathBlock={optionLooksMath} />
                        </Label>
                      </div>
                    ))}
                  </RadioGroup>
                )}
              </div>
            )
          })}

          <Button
            type="submit"
            disabled={submitting}
            className={cn(
              "h-12 w-full rounded-full text-base font-semibold text-white shadow-lg",
              a.submit,
            )}
          >
            {submitting ? "Submitting…" : "Submit answers"}
          </Button>
        </form>
      </div>

      <div className="pointer-events-none fixed bottom-6 right-6 z-30">
        <div className="pointer-events-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-900 text-sm font-bold text-white shadow-xl dark:bg-white dark:text-slate-900">
          {progress}%
        </div>
      </div>
    </div>
  )
}
