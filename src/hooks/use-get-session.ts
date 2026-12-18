import axios from 'axios'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const useGetSession = () => {
  const pathname = usePathname()
  const [loading, setLoading] = useState(true)
  const [loggedIn, setLoggedIn] = useState(false)

  // Check again on every navigation, login and logout both change the route
  useEffect(() => {
    const getSession = async () => {
      setLoading(true)
      try {
        const response = await axios.get(`/api/auth/get-session`)
        if (response.data.error) throw new Error(response.data.error)
        if (response.data.success !== true)
          throw new Error(response.data.message)
        setLoggedIn(response.data.loggedIn === true)
      } catch (error: any) {
        setLoggedIn(false)
      } finally {
        setLoading(false)
      }
    }
    getSession()
  }, [pathname])
  return { loading, loggedIn }
}

export default useGetSession
