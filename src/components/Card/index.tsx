'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React, { Fragment } from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'

export type CardPostData = Pick<Post, 'slug' | 'categories' | 'meta' | 'title'>

export const Card: React.FC<{
  alignItems?: 'center'
  className?: string
  doc?: CardPostData
  relationTo?: 'posts'
  showCategories?: boolean
  title?: string
}> = (props) => {
  const { card, link } = useClickableCard({})
  const { className, doc, relationTo, showCategories, title: titleFromProps } = props

  const { slug, categories, meta, title } = doc || {}
  const { description, image: metaImage } = meta || {}

  const hasCategories = categories && Array.isArray(categories) && categories.length > 0
  const titleToUse = titleFromProps || title
  const sanitizedDescription = description?.replace(/\s/g, ' ') // replace non-breaking space with white space
  const href = `/${relationTo}/${slug}`

  return (
    <article
      ref={card.ref}
      className={cn(
        'group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl',
        className,
      )}
    >
      <div className="relative overflow-hidden">
        {!metaImage ? (
          <div className="h-60 bg-gray-100 flex items-center justify-center">
            <span className="text-gray-400">No Image</span>
          </div>
        ) : (
          typeof metaImage !== 'string' && (
            <div className="overflow-hidden">
              <Media
                resource={metaImage}
                size="33vw"
                className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
          )
        )}
      </div>

      <div className="p-6">
        {showCategories && hasCategories && (
          <div className="mb-3">
            {categories?.map((category, index) => {
              if (typeof category === 'object') {
                return (
                  <span
                    key={index}
                    className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-600"
                  >
                    {category.title}
                  </span>
                )
              }

              return null
            })}
          </div>
        )}

        <h3 className="mb-3 text-2xl font-bold leading-tight">
          <Link href={href} ref={link.ref} className="transition-colors hover:text-blue-600">
            {titleToUse}
          </Link>
        </h3>

        {description && <p className="mb-5 line-clamp-3 text-gray-600">{sanitizedDescription}</p>}

        <Link href={href} className="inline-flex items-center font-semibold text-blue-600">
          Read Article →
        </Link>
      </div>
    </article>
  )
}
