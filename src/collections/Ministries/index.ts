import type { CollectionConfig } from 'payload'

import {
  BlocksFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { authenticated } from '../../access/authenticated'
import { authenticatedOrPublished } from '../../access/authenticatedOrPublished'
import { Archive } from '../../blocks/ArchiveBlock/config'
import { CallToAction } from '../../blocks/CallToAction/config'
import { Content } from '../../blocks/Content/config'
import { MediaBlock } from '../../blocks/MediaBlock/config'
import { hero } from '@/heros/config'
import { slugField } from '@/fields/slug'
import { generatePreviewPath } from '../../utilities/generatePreviewPath'

import {
  MetaDescriptionField,
  MetaImageField,
  MetaTitleField,
  OverviewField,
  PreviewField,
} from '@payloadcms/plugin-seo/fields'

const Ministries: CollectionConfig = {
  slug: 'ministries',
  labels: {
    singular: 'Ministry / Program',
    plural: 'Ministries & Programs',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'status', 'createdAt'],
    livePreview: {
      url: ({ data }) => {
        const path = generatePreviewPath({
          slug: typeof data?.slug === 'string' ? data.slug : '',
          collection: 'ministries',
        })

        return `${process.env.NEXT_PUBLIC_SERVER_URL}${path}`
      },
    },
    preview: (data) => {
      const path = generatePreviewPath({
        slug: typeof data?.slug === 'string' ? data.slug : '',
        collection: 'ministries',
      })

      return `${process.env.NEXT_PUBLIC_SERVER_URL}${path}`
    },
  },
  access: {
    create: authenticated,
    delete: authenticated,
    read: authenticatedOrPublished,
    update: authenticated,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      defaultValue: 'New Ministry/Program',
    },
    {
      type: 'tabs',
      tabs: [
        {
          fields: [hero],
          label: 'Hero',
        },
        {
          fields: [
            {
              name: 'type',
              type: 'select',
              required: true,
              options: [
                { label: 'Ministry', value: 'ministry' },
                { label: 'Program', value: 'program' },
              ],
              admin: { description: 'Select whether this entry is a Ministry or a Program' },
              defaultValue: 'ministry',
            },
            {
              name: 'subheader',
              type: 'text',
              required: false,
              admin: { description: 'A short tagline or subtitle for this ministry/program' },
            },
            {
              name: 'description',
              type: 'richText',
              editor: lexicalEditor({
                features: ({ rootFeatures }) => {
                  return [
                    ...rootFeatures,
                    HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
                    FixedToolbarFeature(),
                    InlineToolbarFeature(),
                  ]
                },
              }),
              required: false,
            },
            {
              name: 'featuredMedia',
              type: 'upload',
              relationTo: 'media',
              required: false,
              admin: {
                description: 'Upload an image or videoto feature on this ministry/program page',
              },
            },
            {
              name: 'mediaPosition',
              type: 'select',
              defaultValue: 'left',
              options: [
                { label: 'Left', value: 'left' },
                { label: 'Right', value: 'right' },
                { label: 'Full Width', value: 'fullWidth' },
              ],
              admin: {
                condition: (data) => Boolean(data?.featuredMedia) || Boolean(data?.featuredVideo),
                description: 'Select the position of the featured media',
              },
            },
            {
              name: 'mediaSlider',
              type: 'array',
              admin: { description: 'Add multiple images to create a slider' },
              fields: [
                { name: 'media', type: 'upload', relationTo: 'media', required: true },
                { name: 'caption', type: 'text', required: false },
              ],
            },
            {
              name: 'contentColumns',
              type: 'array',
              admin: { description: 'Add content in columns format' },
              fields: [
                {
                  name: 'size',
                  type: 'select',
                  defaultValue: 'half',
                  options: [
                    { label: 'One Third', value: 'oneThird' },
                    { label: 'Half', value: 'half' },
                    { label: 'Two Thirds', value: 'twoThirds' },
                    { label: 'Full', value: 'full' },
                  ],
                },
                { name: 'columnTitle', type: 'text', required: false },
                {
                  name: 'columnContent',
                  type: 'richText',
                  editor: lexicalEditor({
                    features: ({ rootFeatures }) => {
                      return [
                        ...rootFeatures,
                        HeadingFeature({ enabledHeadingSizes: ['h2', 'h3', 'h4'] }),
                        FixedToolbarFeature(),
                        InlineToolbarFeature(),
                      ]
                    },
                  }),
                  required: false,
                },
                { name: 'columnMedia', type: 'upload', relationTo: 'media', required: false },
                { name: 'columnVideo', type: 'upload', relationTo: 'media', required: false },
                {
                  name: 'mediaAlignment',
                  type: 'select',
                  defaultValue: 'top',
                  options: [
                    { label: 'Top', value: 'top' },
                    { label: 'Left', value: 'left' },
                    { label: 'Right', value: 'right' },
                    { label: 'Bottom', value: 'bottom' },
                    { label: 'Inline with Text', value: 'inline' },
                  ],
                  admin: {
                    condition: (data, siblingData) =>
                      Boolean(siblingData?.columnMedia) || Boolean(siblingData?.columnVideo),
                    description: 'Select how the media aligns with the text',
                  },
                },
              ],
            },
            { name: 'startDate', type: 'date', required: false, defaultValue: () => new Date() },
            {
              name: 'layout',
              type: 'blocks',
              blocks: [CallToAction, Content, MediaBlock, Archive],
              required: false,
              admin: { description: 'Add content blocks to build your ministry/program page' },
            },
          ],
          label: 'Content',
        },
        {
          fields: [
            {
              name: 'relatedMinistries',
              type: 'relationship',
              admin: {
                position: 'sidebar',
              },
              filterOptions: ({ id }) => {
                return {
                  id: {
                    not_in: [id],
                  },
                }
              },
              hasMany: true,
              relationTo: 'ministries',
            },
          ],
          label: 'Related',
        },
        {
          name: 'meta',
          label: 'SEO',
          fields: [
            OverviewField({
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
              imagePath: 'meta.image',
            }),
            MetaTitleField({
              hasGenerateFn: true,
            }),
            MetaImageField({
              relationTo: 'media',
            }),
            MetaDescriptionField({}),
            PreviewField({
              hasGenerateFn: true,
              titlePath: 'meta.title',
              descriptionPath: 'meta.description',
            }),
          ],
        },
      ],
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      required: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'status',
      type: 'select',
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Active', value: 'active' },
        { label: 'Inactive', value: 'inactive' },
      ],
      defaultValue: 'draft',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'publishedAt',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
      },
      hooks: {
        beforeChange: [
          ({ siblingData, value }) => {
            if (siblingData.status === 'active' && !value) {
              return new Date()
            }
            return value
          },
        ],
      },
    },
    ...slugField('name'),
  ],
  hooks: {
    afterChange: [
      async ({ req, doc }) => {
        // Revalidate paths for this ministry/program
        if (req.payload && doc.slug) {
          const path = `/ministries/${doc.slug}`
          try {
            await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/api/revalidate?path=${path}`, {
              method: 'POST',
            })
          } catch (err) {
            req.payload.logger.error(`Error revalidating path ${path}: ${err.message}`)
          }
        }
      },
    ],
  },
  versions: {
    drafts: {
      autosave: {
        interval: 100, // Optimal for live preview
      },
    },
    maxPerDoc: 50,
  },
}

export default Ministries
