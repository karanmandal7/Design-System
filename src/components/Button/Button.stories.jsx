import { Button } from './Button'

export default {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant:  { control: 'select', options: ['primary','secondary','danger','ghost','outline'] },
    size:     { control: 'select', options: ['sm','md','lg'] },
    loading:  { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
}

export const Primary   = { args: { children: 'Click me', variant: 'primary' } }
export const Secondary = { args: { children: 'Secondary', variant: 'secondary' } }
export const Danger    = { args: { children: 'Delete', variant: 'danger' } }
export const Ghost     = { args: { children: 'Ghost', variant: 'ghost' } }
export const Outline   = { args: { children: 'Outline', variant: 'outline' } }
export const Loading   = { args: { children: 'Saving...', loading: true } }
export const Small     = { args: { children: 'Small', size: 'sm' } }
export const Large     = { args: { children: 'Large', size: 'lg' } }

export const AllVariants = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      {['primary','secondary','danger','ghost','outline'].map(v => (
        <Button key={v} variant={v}>{v}</Button>
      ))}
    </div>
  )
}