import { type PageGraph, pageGraph } from '@/helpers/structured-data'

const StructuredData = (props: PageGraph) => {
  return (
    <script
      dangerouslySetInnerHTML={{
        // Escaped so text from the database can't close the script tag
        __html: JSON.stringify(pageGraph(props)).replace(/</g, '\\u003c')
      }}
      type="application/ld+json"
    />
  )
}

export default StructuredData
