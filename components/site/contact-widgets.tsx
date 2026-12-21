"use client"

import { useState } from "react"
import { ThinkingOrb } from "thinking-orbs"
import { ActionButton } from "@/components/arc/action-button/action-button"
import { SITE } from "@/lib/site"

/** Arc UI action button: copies the email address and confirms it. */
export function CopyEmail() {
  return (
    <ActionButton
      label="Copy email"
      pendingLabel="Copying"
      successLabel="Copied"
      onAction={async () => {
        await navigator.clipboard.writeText(SITE.email)
      }}
    />
  )
}

/** Google Form embed with a Libraries.dev thinking orb while it loads. */
export function FormEmbed() {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className="relative min-h-[782px] overflow-hidden rounded-[28px] border border-white/[0.08] bg-white">
      {!loaded ? (
        <div className="absolute inset-0 z-10 grid place-items-center bg-[#1d1d1f]">
          <div className="flex flex-col items-center gap-4 text-sm text-[#a1a1a6]">
            <ThinkingOrb state="connecting" size={64} />
            Loading the message form…
          </div>
        </div>
      ) : null}
      <iframe
        title="Send a message to Watts Analysis"
        src={SITE.formUrl}
        width="100%"
        height="782"
        className="block w-full border-0"
        onLoad={() => setLoaded(true)}
      >
        Loading…
      </iframe>
    </div>
  )
}
