import { ChangeEvent, useRef } from 'react'

import jsonData from '@/assets/json/links.json'
import useAutosizeTextArea from '@/helpers/autosize'
import type { Errors, Fields } from '@/helpers/validate-item'

interface ItemFieldsProps {
  inputs: Fields
  setInputs: (inputs: Fields) => void
  errors: Errors
  setErrors: (errors: Errors) => void
}

const ItemFields = ({
  inputs,
  setInputs,
  errors,
  setErrors
}: ItemFieldsProps) => {
  const links = jsonData.links

  const textAreaRef = useRef<HTMLTextAreaElement>(null)
  useAutosizeTextArea(textAreaRef, inputs.desc)

  const handleChange = (field: keyof Fields, value: string) => {
    setInputs({ ...inputs, [field]: value })
    setErrors({ ...errors, [field]: undefined })
  }

  return (
    <>
      <div className="space-y-1">
        <label className="text-sm text-30-light">Product Title</label>
        <input
          required
          className="form-input rounded-none border-30-light"
          placeholder="Enter title here"
          type="text"
          value={inputs.title}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            handleChange('title', e.target.value)
          }
        />
        {errors.title && (
          <h1 className="text-xs text-30-dark">{errors.title}</h1>
        )}
      </div>
      <div className="space-y-1">
        <label className="text-sm text-30-light">Product Price</label>
        <input
          required
          className="form-input rounded-none border-30-light"
          min="0"
          placeholder="Enter price in ₹"
          step="any"
          type="number"
          value={inputs.price}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            handleChange('price', e.target.value)
          }
        />
        {errors.price && (
          <h1 className="text-xs text-30-dark">{errors.price}</h1>
        )}
      </div>
      <div className="space-y-1">
        <label className="text-sm text-30-light">Product Description</label>
        <textarea
          ref={textAreaRef}
          required
          className="form-input resize-none rounded-none border-30-light"
          placeholder="Enter product description here"
          rows={1}
          style={{ scrollbarGutter: 'stable' }}
          value={inputs.desc}
          onChange={(e: ChangeEvent<HTMLTextAreaElement>) =>
            handleChange('desc', e.target.value)
          }
        />
        {errors.desc && <h1 className="text-xs text-30-dark">{errors.desc}</h1>}
      </div>
      <div className="space-y-1">
        <label className="text-sm text-30-light">Product Category</label>
        <select
          className="form-input rounded-none border-30-light"
          value={inputs.category}
          onChange={(e: ChangeEvent<HTMLSelectElement>) =>
            handleChange('category', e.target.value)
          }
        >
          {links.map((link) => (
            <option key={link.index} value={link.href}>
              {link.title}
            </option>
          ))}
        </select>
        {errors.category && (
          <h1 className="text-xs text-30-dark">{errors.category}</h1>
        )}
      </div>
    </>
  )
}

export default ItemFields
