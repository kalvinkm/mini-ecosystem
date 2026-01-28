/* eslint-disable @typescript-eslint/no-explicit-any */
import rawPages from '../../config/pages.json'
import { type BlockType } from './blocks'

type RawBlock = {
  type: string
  props: any
}

type RawPage = {
  blocks: RawBlock[]
}

export function parsePages() {
  const page = (rawPages as any).home as RawPage

  return {
    blocks: page.blocks.map((block) => {
      if (!isValidBlock(block.type)) {
        throw new Error(`Bloco inválido: ${block.type}`)
      }

      return {
        type: block.type,
        props: block.props
      }
    })
  }
}

function isValidBlock(type: string): type is BlockType {
  return ['header', 'banner', 'footer'].includes(type)
}
