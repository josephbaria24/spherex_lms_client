"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { toast } from "sonner"
import { ApiError, apiGet, apiPatch } from "@/lib/api"
import {
  IELTS_ACADEMIC_SKILL_GROUPS,
  IELTS_INVENTORY_IDS,
  isDeployedInventoryItem,
} from "@/lib/ielts-academic-materials"
import { Switch } from "@/components/ui/switch"
import { cn } from "@/lib/utils"

type CatalogFlags = {
  mock_session_open?: boolean
  open_mock_ids?: string[]
}

export function IeltsMockSessionToggle({ className }: { className?: string }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [openMockIds, setOpenMockIds] = useState<string[]>([])
  const [ready, setReady] = useState(false)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    apiGet<CatalogFlags>("/reviewers/ielts/answer-keys")
      .then((data) => {
        if (cancelled) return
        setOpen(data.mock_session_open === true)
        setOpenMockIds(Array.isArray(data.open_mock_ids) ? data.open_mock_ids : [])
      })
      .catch(() => {
        if (!cancelled) toast.error("Could not load the mock exam session")
      })
      .finally(() => {
        if (!cancelled) setReady(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  const deployed = IELTS_ACADEMIC_SKILL_GROUPS.flatMap((group) =>
    group.items.filter((item) => isDeployedInventoryItem(item, true, openMockIds)),
  )
  const inventoryHref = `${pathname?.startsWith("/teacher/") ? "/teacher/ielts" : "/admin/ielts"}?view=inventory`

  async function onSwitchChange(next: boolean) {
    const ids =
      openMockIds.length > 0 ? openMockIds : open && !next ? [...IELTS_INVENTORY_IDS] : []
    if (next && ids.length === 0) {
      toast.error("Deploy at least one mock from the inventory first")
      return
    }
    setSaving(true)
    try {
      const data = await apiPatch<CatalogFlags>("/reviewers/ielts/mock-session", {
        mock_session_open: next,
        open_mock_ids: ids,
      })
      setOpen(data.mock_session_open === true)
      setOpenMockIds(Array.isArray(data.open_mock_ids) ? data.open_mock_ids : [])
      toast.success(data.mock_session_open ? "Deployed mocks are live" : "Mock session paused")
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Could not update the mock exam session")
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className={cn("min-w-0", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Mock exam
          </p>
          <p className="mt-1 text-sm font-semibold leading-tight">Session lock</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            {open
              ? deployed.length > 0
                ? `${deployed.length} deployed ${deployed.length === 1 ? "mock is" : "mocks are"} live.`
                : "Session is live"
              : openMockIds.length > 0
                ? "Paused. The inventory selection is kept."
                : "Deploy mocks from the inventory, then start the session."}
          </p>
          <Link
            href={inventoryHref}
            className="mt-1 inline-block text-[11px] font-semibold text-[#FF4B1A] hover:underline"
          >
            Open inventory
          </Link>
        </div>
        <label className="flex shrink-0 flex-col items-end gap-1.5">
          <Switch
            checked={open}
            disabled={!ready || saving}
            onCheckedChange={(checked) => void onSwitchChange(checked)}
            aria-label="Start the IELTS mock exam session"
          />
          <span
            className={cn(
              "text-[11px] font-semibold uppercase tracking-wide",
              open ? "text-emerald-600 dark:text-emerald-400" : "text-muted-foreground",
            )}
          >
            {open ? "Live" : "Waiting"}
          </span>
        </label>
      </div>
    </div>
  )
}
