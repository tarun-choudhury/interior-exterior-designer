'use client'
import LinkButton from '@/common/link-button'
import useGetSession from '@/hooks/use-get-session'

const BackButton = () => {
  const { loggedIn } = useGetSession()

  if (loggedIn)
    return (
      <LinkButton
        href="/create-items"
        text="Back to Create Items"
        variant="primary"
      />
    )

  return (
    <LinkButton href="/catalogue" text="Browse our work" variant="primary" />
  )
}

export default BackButton
