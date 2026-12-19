import { useEffect } from 'react'

function PageMetadata({ title, description }) {
  useEffect(() => {
    const previousTitle = document.title
    let descriptionMeta = document.head.querySelector(
      'meta[name="description"]',
    )
    const previousDescription = descriptionMeta?.content
    const createdDescriptionMeta = !descriptionMeta

    if (!descriptionMeta) {
      descriptionMeta = document.createElement('meta')
      descriptionMeta.name = 'description'
      document.head.append(descriptionMeta)
    }

    document.title = title
    descriptionMeta.content = description

    return () => {
      document.title = previousTitle

      if (createdDescriptionMeta) {
        descriptionMeta.remove()
      } else {
        descriptionMeta.content = previousDescription
      }
    }
  }, [description, title])

  return null
}

export default PageMetadata
