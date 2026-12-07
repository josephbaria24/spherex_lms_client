"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { BookOpen, Headphones, Mic, PenLine } from "lucide-react"
import { toast } from "sonner"
import { ApiError, apiGet, apiPatch } from "@/lib/api"
import {
  IELTS_ACADEMIC_SKILL_GROUPS,
  expandInventorySelection,
  type IeltsSkill,
  type IeltsSkillMockItem,
} from "@/lib/ielts-academic-materials"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

type CatalogFlags = {
  mock_session_open?: boolean
  open_mock_ids?: string[]
}

const SKILL_ICON: Record<IeltsSkill, typeof Headphones> = {
  Listening: Headphones,
  Reading: BookOpen,
  Writing: PenLine,
  Speaking: Mic,
}

export function IeltsMockInventory({ query = "" }: { query?: string }) {
  const [sessionOpen, setSessionOpen] = useState(false)
  const [openIds, setOpenIds] = useState<string[]>([])
  const [ready, setReady] = useState(false)
  const [savingId, setSavingId] = useState<string | null>(null)
  const sessionRef = useRef(false)
  const shelfRef = useRef<string[]>([])

  useEffect(() => {
    sessionRef.current = sessionOpen
  }, [sessionOpen])

  useEffect(() => {
    let cancelled = false
    apiGet<CatalogFlags>("/reviewers/ielts/answer-keys")
      .then((data) => {
        if (cancelled) return
        const ids = Array.isArray(data.open_mock_ids) ? data.open_mock_ids : []
        setSessionOpen(data.mock_session_open === true)
        setOpenIds(ids)
        sessionRef.current = data.mock_session_open === true
      })
      .catch(() => {
        if (!cancelled) toast.error("Could not load the mock inventory")
      })
      .finally(() => {
        if (!cancelled) setReady(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const needle = query.trim().toLowerCase()

  const shelves = useMemo(() => {
    return IELTS_ACADEMIC_SKILL_GROUPS.map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        if (!item.mockId) return false
        if (!needle) return true
        const hay = `${group.skill} ${item.title} ${item.day ?? ""} ${item.practiceTitle ?? ""}`.toLowerCase()
        return hay.includes(needle)
      }),
    })).filter((group) => group.items.length > 0 || !needle)
  }, [needle])

  const shelfIds = useMemo(() => {
    if (sessionOpen && openIds.length === 0) {
      return IELTS_ACADEMIC_SKILL_GROUPS.flatMap((group) =>
        group.items.filter((item) => item.mockId).map((item) => item.id),
      )
    }
    return expandInventorySelection(openIds)
  }, [openIds, sessionOpen])

  const shelfSet = useMemo(() => new Set(shelfIds), [shelfIds])

  useEffect(() => {
    shelfRef.current = shelfIds
  }, [shelfIds])

  async function persist(nextOpen: boolean, ids: string[]) {
    const data = await apiPatch<CatalogFlags>("/reviewers/ielts/mock-session", {
      mock_session_open: nextOpen,
      open_mock_ids: ids,
    })
    const saved = Array.isArray(data.open_mock_ids) ? data.open_mock_ids : []
    const live = data.mock_session_open === true
    setSessionOpen(live)
    setOpenIds(saved)
    sessionRef.current = live
    return { live, saved }
  }

  async function deployItem(item: IeltsSkillMockItem, on: boolean) {
    if (!item.mockId) return
    const base = shelfRef.current
    const draft = on ? Array.from(new Set([...base, item.id])) : base.filter((id) => id !== item.id)
    const nextOpen = on ? true : sessionRef.current && draft.length > 0
    setSavingId(item.id)
    try {
      await persist(nextOpen, draft)
      toast.success(on ? `${item.title} is deployed` : `${item.title} is back in stock`)
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Could not update this mock")
    } finally {
      setSavingId(null)
    }
  }

  async function deploySkill(skill: IeltsSkill, on: boolean) {
    const skillIds = IELTS_ACADEMIC_SKILL_GROUPS.find((group) => group.skill === skill)
      ?.items.filter((item) => item.mockId)
      .map((item) => item.id) ?? []
    const base = shelfRef.current
    const draft = on
      ? Array.from(new Set([...base, ...skillIds]))
      : base.filter((id) => !skillIds.includes(id))
    const nextOpen = on ? draft.length > 0 : sessionRef.current && draft.length > 0
    setSavingId(skill)
    try {
      await persist(nextOpen, draft)
      toast.success(on ? `${skill} mocks are deployed` : `${skill} mocks are back in stock`)
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Could not update this skill")
    } finally {
      setSavingId(null)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Mock inventory
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Stock stays here. Deploy the papers learners should take.{" "}
            {ready
              ? sessionOpen
                ? `${shelfIds.length} live now.`
                : shelfIds.length > 0
                  ? `${shelfIds.length} selected. The session is paused, so learners cannot open them yet.`
                  : "Nothing is deployed."
              : "Loading the shelf…"}
          </p>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {shelves.map((group) => {
          const Icon = SKILL_ICON[group.skill]
          const stock = group.items.filter((item) => item.mockId)
          const selected = stock.filter((item) => shelfSet.has(item.id)).length
          return (
            <section
              key={group.skill}
              className="overflow-hidden rounded-xl border border-border/70 bg-card"
            >
              <div className="flex items-center justify-between gap-3 border-b border-border/60 px-3 py-2.5">
                <div className="flex min-w-0 items-center gap-2">
                  <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{group.skill}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {selected} deployed · {stock.length} in stock
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2 text-xs"
                    disabled={!ready || savingId != null || stock.length === 0}
                    onClick={() => void deploySkill(group.skill, true)}
                  >
                    Deploy all
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="h-7 px-2 text-xs"
                    disabled={!ready || savingId != null || selected === 0}
                    onClick={() => void deploySkill(group.skill, false)}
                  >
                    Recall
                  </Button>
                </div>
              </div>
              {stock.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                  No papers match this search.
                </p>
              ) : (
                <ul className="divide-y divide-border/60">
                  {stock.map((item) => {
                    const deployed = shelfSet.has(item.id)
                    const busy = savingId === item.id || savingId === group.skill
                    return (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 px-3 py-2.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {item.day ? (
                              <span className="text-muted-foreground">{item.day}</span>
                            ) : null}
                            {item.day ? <span className="mx-1.5 text-border">·</span> : null}
                            {item.title}
                          </p>
                          <p className="truncate text-[11px] text-muted-foreground">
                            {deployed
                              ? sessionOpen
                                ? "Live for learners"
                                : "Selected · session paused"
                              : "In stock"}
                            {item.practiceTitle ? ` · ${item.practiceTitle}` : ""}
                          </p>
                        </div>
                        <label className="flex shrink-0 items-center gap-2">
                          <span
                            className={cn(
                              "text-[10px] font-semibold uppercase tracking-wide",
                              deployed
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-muted-foreground",
                            )}
                          >
                            {deployed ? "Deployed" : "Stock"}
                          </span>
                          <Switch
                            checked={deployed}
                            disabled={!ready || busy}
                            onCheckedChange={(checked) => void deployItem(item, checked)}
                            aria-label={`${deployed ? "Recall" : "Deploy"} ${group.skill} ${item.title}`}
                          />
                        </label>
                      </li>
                    )
                  })}
                </ul>
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
