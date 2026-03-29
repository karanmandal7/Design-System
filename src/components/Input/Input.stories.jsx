import { Input } from './Input'

export default {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
}

export const Default    = { args: { label: 'Email', placeholder: 'you@example.com' } }
export const WithHelper = { args: { label: 'Username', helper: 'Must be 3–20 characters', placeholder: 'johndoe' } }
export const WithError  = { args: { label: 'Email', error: 'Invalid email address', placeholder: 'you@example.com' } }
export const Disabled   = { args: { label: 'Email', placeholder: 'you@example.com', disabled: true } }