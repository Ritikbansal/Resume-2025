import { redirect } from "next/navigation"
import HomePage from "../page"

// Valid sections that should be handled
const validSections = ["about", "projects", "skills", "certificates", "achievements", "contact"]

interface PageProps {
  params: {
    section: string
  }
}

export default function SectionPage({ params }: PageProps) {
  if (!validSections.includes(params.section)) {
    redirect("/")
  }

  return <HomePage />
}

export function generateStaticParams() {
  return validSections.map((section) => ({
    section: section,
  }))
}

export function generateMetadata({ params }: PageProps) {
  const sectionTitles = {
    about: "About - Alex Johnson",
    projects: "Projects - Alex Johnson",
    skills: "Skills - Alex Johnson",
    certificates: "Certificates - Alex Johnson",
    achievements: "Achievements - Alex Johnson",
    contact: "Contact - Alex Johnson",
  }

  const title = sectionTitles[params.section as keyof typeof sectionTitles] || "Alex Johnson - Full Stack Developer"

  return {
    title,
    description: "Full Stack Developer specializing in React, Node.js, and cloud technologies",
  }
}
