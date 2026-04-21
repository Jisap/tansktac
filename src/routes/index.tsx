import SkillCard from '#/components/SkillCard'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  return (
    <main className="page-wrap px-4 pb-8 pt-14">
      <h1 className="text-4xl font-bold">Welcome to TanStack Start</h1>
      
      <ul className="mt-6 list-none p-0 space-y-5">
        <li>
          <SkillCard name="prueba1" />
        </li>
        <li>
          <SkillCard name="prueba2" />
        </li>
        <li>
          <SkillCard name="prueba3" />
        </li>
      </ul>
    </main>
  )
}
