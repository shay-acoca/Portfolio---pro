import { notFound } from "next/navigation"
import { launchTargets } from "@/lib/launch-targets"
import { LaunchScreen } from "./launch-screen"

export function generateStaticParams() {
  return Object.keys(launchTargets).map((app) => ({ app }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Promise<{ app: string }> }) {
  const { app } = await params
  const target = launchTargets[app]
  return { title: target ? `${target.name} | Shay Acoca` : "Shay Acoca", robots: { index: false } }
}

export default async function LaunchPage({ params }: { params: Promise<{ app: string }> }) {
  const { app } = await params
  const target = launchTargets[app]
  if (!target) notFound()
  return <LaunchScreen target={target} />
}
