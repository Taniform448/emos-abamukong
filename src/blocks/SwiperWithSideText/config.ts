import { linkGroup } from '@/fields/linkGroup'
import {
  lexicalEditor,
  HeadingFeature,
  FixedToolbarFeature,
  InlineToolbarFeature,
} from '@payloadcms/richtext-lexical'
import { Block } from 'payload'
import { title } from 'process'

export const SwiperWithSideText: Block = {
  slug: 'swiperWithSideText',
  interfaceName: 'SwiperWithSideText',

  fields: [
    {
      name: 'title',
      type: 'text',
      defaultValue: 'This is the Title',
    },
    {
      name: 'description',
      type: 'richText',
    },
    {
      name: 'swiper',
      type: 'array',
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
        {
          name: 'richText',
          type: 'richText',
          required: true,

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
        },
        linkGroup({
          overrides: {
            name: 'buttons',
          },
        }),
      ],
    },
  ],
}
