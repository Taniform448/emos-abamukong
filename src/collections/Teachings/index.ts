import { CollectionConfig } from 'payload'
import { slugField } from '@/fields/slug'

const Teachings: CollectionConfig = {
  slug: 'teachings',
  labels: {
    singular: 'Teaching',
    plural: 'Teachings Collection',
  },
  timestamps: true,
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'type', 'createdAt'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'New Teaching',
    },
    {
      name: 'type',
      type: 'select',
      options: [
        { label: 'Video', value: 'video' },
        { label: 'Audio', value: 'audio' },
      ],
      required: true,
      defaultValue: 'video/audio',
    },
    {
      name: 'teachingTitle',
      type: 'textarea',
      required: false,
      defaultValue: 'teachingDescription',
    },
    {
      name: 'file',
      type: 'upload',
      relationTo: 'media',
      required: true,
    },
    {
      name: 'duration',
      type: 'text',
      required: false,
      defaultValue: '00:00',
    },
    {
      name: 'publishedDate',
      type: 'date',
      required: false,
      defaultValue: () => new Date(),
    },
    ...slugField(),
  ],
}

export default Teachings
