import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/users/$username/skills/$skillid')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/users/$username/skills/$skillid"!</div>
}
