"use client"

import { Section } from "@/components/site/section"
import { Blueprint } from "@/components/site/blueprint"
import { useLang } from "@/lib/i18n"
import { examMap } from "@/lib/content"

/** Mapa da prova: o momento único da página, agora com seção própria. */
export function ExamMap() {
  const { t } = useLang()
  return (
    <Section id="mapa">
      <div className="container-site">
        <h2 className="mt-gap-in max-w-[20ch] text-[clamp(2rem,3.4vw,2.8rem)]">{t(examMap.h2)}</h2>
        <Blueprint />
      </div>
    </Section>
  )
}
