import axios from 'axios'
import { useState } from 'react'
import { toast } from 'react-hot-toast'

const useSendEmail = () => {
  const [loading, setLoading] = useState(false)

  // The route tells a contact enquiry from a catalogue one by its fields, website is the honeypot
  const sendEmail = async (data: any) => {
    setLoading(true)
    try {
      const response = await axios.post('/api/email', data)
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
