import type { Field, GlobalConfig } from 'payload'

import { revalidatePortfolio } from './hooks/revalidatePortfolio'

const iconOptions = [
  { label: 'Home', value: 'home' },
  { label: 'User', value: 'user' },
  { label: 'Briefcase', value: 'briefcase' },
  { label: 'Certificate', value: 'certificate' },
  { label: 'Layers', value: 'layers' },
  { label: 'Shapes', value: 'shapes' },
  { label: 'Grid', value: 'grid' },
  { label: 'Mail', value: 'mail' },
  { label: 'GitHub', value: 'github' },
  { label: 'LinkedIn', value: 'linkedin' },
  { label: 'Brain', value: 'brain' },
  { label: 'Chart', value: 'chart' },
  { label: 'Database', value: 'database' },
  { label: 'Code', value: 'code' },
  { label: 'External link', value: 'external' },
]

const iconField = (name = 'icon'): Field => ({
  name,
  type: 'select',
  defaultValue: 'code',
  options: iconOptions,
  required: true,
})

export const Portfolio: GlobalConfig = {
  slug: 'portfolio',
  label: 'Portfolio Website',
  admin: {
    group: 'Portfolio',
    livePreview: {
      url: () => '/',
    },
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Design & Media',
          fields: [
            {
              name: 'design',
              type: 'group',
              fields: [
                { name: 'accentColor', type: 'text', defaultValue: '#fa5252', required: true },
                { name: 'backgroundColor', type: 'text', defaultValue: '#050505', required: true },
                { name: 'textColor', type: 'text', defaultValue: '#ffffff', required: true },
                { name: 'mutedColor', type: 'text', defaultValue: '#999999', required: true },
                { name: 'panelColor', type: 'text', defaultValue: 'rgba(9,9,9,0.78)', required: true },
                { name: 'borderColor', type: 'text', defaultValue: '#565656', required: true },
                {
                  name: 'backgroundOpacity',
                  type: 'number',
                  defaultValue: 0.3,
                  min: 0,
                  max: 1,
                  required: true,
                },
                { name: 'backgroundMedia', type: 'upload', relationTo: 'media' },
                { name: 'favicon', type: 'upload', relationTo: 'media' },
                { name: 'logo', type: 'upload', relationTo: 'media' },
                { name: 'profileImage', type: 'upload', relationTo: 'media' },
                { name: 'roundTextImage', type: 'upload', relationTo: 'media' },
              ],
            },
            {
              name: 'seo',
              type: 'group',
              fields: [
                { name: 'title', type: 'text', required: true },
                { name: 'description', type: 'textarea', required: true },
              ],
            },
          ],
        },
        {
          label: 'Profile & Navigation',
          fields: [
            {
              name: 'profile',
              type: 'group',
              fields: [
                { name: 'designation', type: 'text', required: true },
                { name: 'email', type: 'email', required: true },
                { name: 'address', type: 'text', required: true },
                { name: 'copyright', type: 'text', required: true },
                { name: 'buttonLabel', type: 'text', defaultValue: 'Get In Touch', required: true },
                {
                  name: 'buttonUrl',
                  type: 'text',
                  defaultValue: 'mailto:adeela88sal@gmail.com',
                  required: true,
                },
              ],
            },
            {
              name: 'navigationSettings',
              type: 'group',
              fields: [
                { name: 'menuLabel', type: 'text', defaultValue: 'Menu', required: true },
                {
                  name: 'openMenuLabel',
                  type: 'text',
                  defaultValue: 'Open navigation',
                  required: true,
                },
                {
                  name: 'closeMenuLabel',
                  type: 'text',
                  defaultValue: 'Close navigation',
                  required: true,
                },
              ],
            },
            {
              name: 'socialLinks',
              type: 'array',
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'url', type: 'text', required: true },
                iconField(),
              ],
            },
            {
              name: 'navigation',
              type: 'array',
              fields: [
                { name: 'label', type: 'text', required: true },
                { name: 'target', type: 'text', required: true },
                iconField(),
              ],
            },
          ],
        },
        {
          label: 'Hero & About',
          fields: [
            {
              name: 'hero',
              type: 'group',
              fields: [
                { name: 'eyebrow', type: 'text', required: true },
                iconField('eyebrowIcon'),
                { name: 'heading', type: 'text', required: true },
                { name: 'highlight', type: 'text', required: true },
                { name: 'description', type: 'textarea', required: true },
                {
                  name: 'scrollLabel',
                  type: 'text',
                  defaultValue: 'Go to projects',
                  required: true,
                },
                {
                  name: 'scrollTarget',
                  type: 'text',
                  defaultValue: '#portfolio',
                  required: true,
                },
                { name: 'scrollSymbol', type: 'text', defaultValue: '↓', required: true },
                {
                  name: 'metrics',
                  type: 'array',
                  maxRows: 4,
                  fields: [
                    { name: 'value', type: 'text', required: true },
                    { name: 'label', type: 'textarea', required: true },
                  ],
                },
              ],
            },
            {
              name: 'about',
              type: 'group',
              fields: [
                { name: 'eyebrow', type: 'text', required: true },
                iconField('eyebrowIcon'),
                { name: 'heading', type: 'text', required: true },
                { name: 'highlight', type: 'text', required: true },
                {
                  name: 'paragraphs',
                  type: 'array',
                  fields: [{ name: 'text', type: 'textarea', required: true }],
                },
              ],
            },
          ],
        },
        {
          label: 'Experience',
          fields: [
            {
              name: 'educationSection',
              type: 'group',
              fields: [
                { name: 'eyebrow', type: 'text', required: true },
                iconField('eyebrowIcon'),
                { name: 'heading', type: 'text', required: true },
                { name: 'highlight', type: 'text', required: true },
                {
                  name: 'items',
                  type: 'array',
                  fields: [
                    { name: 'date', type: 'text', required: true },
                    { name: 'title', type: 'text', required: true },
                    { name: 'subtitle', type: 'text', required: true },
                  ],
                },
              ],
            },
            {
              name: 'certificationsSection',
              type: 'group',
              fields: [
                { name: 'eyebrow', type: 'text', required: true },
                iconField('eyebrowIcon'),
                { name: 'heading', type: 'text', required: true },
                { name: 'highlight', type: 'text', required: true },
                {
                  name: 'items',
                  type: 'array',
                  fields: [
                    { name: 'date', type: 'text', required: true },
                    { name: 'title', type: 'text', required: true },
                    { name: 'subtitle', type: 'text', required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Skills & Services',
          fields: [
            {
              name: 'specializationsSection',
              type: 'group',
              fields: [
                { name: 'eyebrow', type: 'text', required: true },
                iconField('eyebrowIcon'),
                { name: 'heading', type: 'text', required: true },
                { name: 'highlight', type: 'text', required: true },
                {
                  name: 'items',
                  type: 'array',
                  fields: [
                    { name: 'title', type: 'text', required: true },
                    { name: 'description', type: 'textarea', required: true },
                    iconField(),
                  ],
                },
              ],
            },
            {
              name: 'skillsSection',
              type: 'group',
              fields: [
                { name: 'eyebrow', type: 'text', required: true },
                iconField('eyebrowIcon'),
                { name: 'heading', type: 'text', required: true },
                { name: 'highlight', type: 'text', required: true },
                {
                  name: 'categories',
                  type: 'array',
                  fields: [
                    { name: 'title', type: 'text', required: true },
                    {
                      name: 'skills',
                      type: 'array',
                      fields: [
                        { name: 'label', type: 'text', required: true },
                        { name: 'symbol', type: 'text', required: true },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Projects & Contact',
          fields: [
            {
              name: 'projectsSection',
              type: 'group',
              fields: [
                { name: 'eyebrow', type: 'text', required: true },
                iconField('eyebrowIcon'),
                { name: 'heading', type: 'text', required: true },
                { name: 'highlight', type: 'text', required: true },
                {
                  name: 'items',
                  type: 'array',
                  fields: [
                    { name: 'title', type: 'text', required: true },
                    { name: 'url', type: 'text', required: true },
                    { name: 'description', type: 'textarea', required: true },
                    { name: 'image', type: 'upload', relationTo: 'media' },
                    {
                      name: 'tags',
                      type: 'array',
                      fields: [{ name: 'label', type: 'text', required: true }],
                    },
                  ],
                },
                { name: 'buttonLabel', type: 'text', required: true },
                { name: 'buttonUrl', type: 'text', required: true },
              ],
            },
            {
              name: 'contactSection',
              type: 'group',
              fields: [
                { name: 'eyebrow', type: 'text', required: true },
                iconField('eyebrowIcon'),
                { name: 'heading', type: 'text', required: true },
                { name: 'highlight', type: 'text', required: true },
                { name: 'description', type: 'textarea', required: true },
                {
                  name: 'links',
                  type: 'array',
                  fields: [
                    { name: 'label', type: 'text', required: true },
                    { name: 'value', type: 'text', required: true },
                    { name: 'url', type: 'text', required: true },
                    iconField(),
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [revalidatePortfolio],
  },
}
