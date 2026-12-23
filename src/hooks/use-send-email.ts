import axios from 'axios'
import { useState } from 'react'
import { toast } from 'react-hot-toast'

const useSendEmail = () => {
  const [loading, setLoading] = useState(false)

  // website is the honeypot field, only bots fill it in
  const sendEmail = async ({ from, subject, message, phone, website }: any) => {
    const { title, image_url, price, desc } = message
    setLoading(true)
    try {
      const response = await axios.post('/api/email', {
        from,
        subject,
        title,
        image_url,
        price,
        desc,
        phone,
        website
      })
      if (response.data.error) throw new Error(response.data.error)
      if (response.data.success !== true) throw new Error(response.data.message)
      toast.success('Enquiry sent, we will get back to you soon')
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
