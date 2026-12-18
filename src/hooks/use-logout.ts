import axios from 'axios'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import toast from 'react-hot-toast'

const useLogout = () => {
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const logout = async () => {
    setLoading(true)
    try {
      const response = await axios.post('/api/auth/logout')
      if (response.data.error) throw new Error(response.data.error)
      if (response.data.success !== true) throw new Error(response.data.message)
      toast.success('Logout successful')
      router.push('/login')
    } catch (error: any) {
      toast.error(`Logout failed: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  return { loading, logout }
}

export default useLogout
