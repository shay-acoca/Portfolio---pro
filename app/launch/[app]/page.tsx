import { notFound } from "next/navigation"
import { launchTargets } from "@/lib/launch-targets"
import { LaunchScreen } from "./launch-screen"

export function generateStaticParams() {
  return Object.keys(launchTargets).map((app) => ({ app }))
}

export const dynamicParams = false

export function generateMetadata({ params }: { params: { app: string } }) {
  const target = launchTargets[params.app]
  return { title: target ? `${target.name} | Shay Acoca` : "Shay Acoca", robots: { index: false } }
}

export default function LaunchPage({ params }: { params: { app: string } }) {
  const target = launchTargets[params.app]
  if (!target) notFound()
  return <LaunchScreen target={target} />
}
