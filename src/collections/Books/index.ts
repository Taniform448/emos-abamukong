import { CollectionConfig } from 'payload'
import { slugField } from '@/fields/slug'

const Books: CollectionConfig = {
  slug: 'books',
  labels: {
    singular: 'Book',
    plural: 'Books',
  },
  timestamps: true,
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'author', 'year', 'createdAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'New Book',
    },

    {
      name: 'author',
      type: 'text',
      required: true,
      defaultValue: 'Emos Abamukong',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'year',
      type: 'number',
      required: true,
      defaultValue: new Date().getFullYear(),
    },
    {
      name: 'description',
      type: 'textarea',
      required: false,
      defaultValue: 'Add book description here...',
    },
    {
      name: 'coverImage',
      type: 'upload',
      relationTo: 'media',
      required: false,
    },
    {
      name: 'pdf',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'genre',
      type: 'select',
      options: ['Non-fiction', 'Biography', 'Spiritual'],
      required: false,
      defaultValue: 'Non-fiction',
    },
    ...slugField(),
  ],
}

export default Books
