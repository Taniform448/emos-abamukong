import type { Block } from 'payload'
import { mediaBlockLexical } from '../../fields/mediaBlockLexical'

export const MediaBlock: Block = {
  slug: 'mediaBlock',
  interfaceName: 'MediaBlock',
  fields: [
    {
      name: 'position',
      type: 'select',
      defaultValue: 'default',
      admin: {
        description: 'Select the position of the media block',
      },
      options: [
        {
          label: 'Default',
          value: 'default',
        },
        {
          label: 'Fullscreen',
          value: 'fullscreen',
        },
        {
          label: 'One Thirds',
          value: 'one-thirds',
        },
        {
          label: 'Two Thirds',
          value: 'two-thirds',
        },
      ],
    },
    {
      name: 'columnLayout',
      type: 'select',
      defaultValue: 'equal',
      admin: {
        description: 'Select the column layout when using Two Columns position',
        condition: (_, siblingData) => siblingData?.position === 'two-columns',
      },
      options: [
        {
          label: 'Equal Columns (50/50)',
          value: 'equal',
        },
        {
          label: 'One Third / Two Thirds (33/67)',
          value: 'one-third-two-thirds',
        },
        {
          label: 'Two Thirds / One Third (67/33)',
          value: 'two-thirds-one-third',
        },
      ],
    },
    {
      name: 'size',
      type: 'select',
      defaultValue: 'full',
      admin: {
        description: 'Select the width of the media within the column',
      },
      options: [
        {
          label: 'One Third',
          value: 'one-third',
        },
        {
          label: 'Half',
          value: 'half',
        },
        {
          label: 'Two Thirds',
          value: 'two-thirds',
        },
        {
          label: 'Full Width',
          value: 'full',
        },
      ],
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'caption',
      type: 'text',
      admin: {
        description: 'Add a caption for the media',
      },
    },
    {
      name: 'contentSide',
      type: 'group',
      admin: {
        description: 'Add content to display alongside the media',
        condition: (_, siblingData) => siblingData?.position !== 'two-columns',
      },
      fields: [
        {
          name: 'enabled',
          type: 'checkbox',
          label: 'Enable content alongside media',
          defaultValue: false,
        },
        {
          name: 'contentPosition',
          type: 'select',
          defaultValue: 'right',
          admin: {
            condition: (_, siblingData) => siblingData?.enabled === true,
            description: 'Select where to position the content relative to the media',
          },
          options: [
            {
              label: 'Left',
              value: 'left',
            },
            {
              label: 'Right',
              value: 'right',
            },
            {
              label: 'Below',
              value: 'below',
            },
          ],
        },
        {
          name: 'title',
          type: 'text',
          admin: {
            condition: (_, siblingData) => siblingData?.enabled === true,
            description: 'Add a title for the content',
          },
        },
        {
          name: 'richText',
          type: 'richText',
          admin: {
            condition: (_, siblingData) => siblingData?.enabled === true,
            description: 'Add rich text content',
          },
          editor: mediaBlockLexical,
        },
      ],
    },
    {
      name: 'mediaPosition',
      type: 'select',
      defaultValue: 'first-column',
      admin: {
        description: 'Select which column to display the media in',
        condition: (_, siblingData) => siblingData?.position === 'two-columns',
      },
      options: [
        {
          label: 'First Column',
          value: 'first-column',
        },
        {
          label: 'Second Column',
          value: 'second-column',
        },
      ],
    },
    {
      name: 'columnContent',
      type: 'group',
      admin: {
        description: 'Configure content for two-column layout',
        condition: (_, siblingData) => siblingData?.position === 'two-columns',
      },
      fields: [
        {
          name: 'firstColumn',
          type: 'group',
          label: 'First Column',
          admin: {
            description: 'Content for the first column',
          },
          fields: [
            {
              name: 'title',
              type: 'text',
              admin: {
                description: 'Add a title for the first column',
              },
            },
            {
              name: 'richText',
              type: 'richText',
              admin: {
                description: 'Add rich text content for the first column',
              },
              editor: mediaBlockLexical,
            },
          ],
        },
        {
          name: 'secondColumn',
          type: 'group',
          label: 'Second Column',
          admin: {
            description: 'Content for the second column',
          },
          fields: [
            {
              name: 'title',
              type: 'text',
              admin: {
                description: 'Add a title for the second column',
              },
            },
            {
              name: 'richText',
              type: 'richText',
              admin: {
                description: 'Add rich text content for the second column',
              },
              editor: mediaBlockLexical,
            },
          ],
        },
      ],
    },
  ],
}
