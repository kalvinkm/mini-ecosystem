import { Header } from '../components/Header'
import { Banner } from '../components/Banner'
import { Footer } from '../components/Footer'

export const blocks = {
  header: Header,
  banner: Banner,
  footer: Footer
} as const

export type BlockType = keyof typeof blocks
