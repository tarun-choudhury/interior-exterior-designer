import axios from 'axios'
import { useState } from 'react'
import { toast } from 'react-hot-toast'

const useSendEmail = () => {
  const [loading, setLoading] = useState(false)

  const sendEmail = async ({ from, subject, message }: any) => {
    const { title, image_url, price, desc } = message
    // Honeypot rendered by email-popup, only bots fill it in
    const website =
      document.querySelector<HTMLInputElement>('input[name="website"]')
        ?.value || ''
    setLoading(true)
    try {
      const response = await axios.post('/api/email', {
        from,
        subject,
        title,
        image_url,
        price,
        desc,
        website
      })
      if (response.data.error) throw new Error(response.data.error)
      if (response.data.success !== true) throw new Error(response.data.message)
      toast.success(response.data.message)
      return true
    } catch (error: any) {
      toast.error(
        `Email failed: ${error.response?.data?.message || error.message}`
      )
      return false
    } finally {
      setLoading(false)
    }
  }
  return { loading, sendEmail }
}

export default useSendEmail
