import { RefObject, useEffect } from 'react'

// Updates the height of a <textarea> when the value changes.
const useAutosizeTextArea = (
  textAreaRef: RefObject<HTMLTextAreaElement | null>,
  value: string
) => {
  useEffect(() => {
    const textArea = textAreaRef.current
    if (textArea) {
      // We need to reset the height momentarily to get the correct scrollHeight for the textarea
      textArea.style.height = '0px'
      const scrollHeight = textArea.scrollHeight

      // We then set the height directly, outside of the render loop
      // Trying to set this with state or a ref will product an incorrect value.
      if (scrollHeight > 192) {
        textArea.style.height = '192px'
        textArea.style.overflowY = 'auto'
      } else {
        textArea.style.height = scrollHeight + 'px'
        textArea.style.overflowY = 'hidden'
      }
    }
  }, [textAreaRef, value])
}

export default useAutosizeTextArea
