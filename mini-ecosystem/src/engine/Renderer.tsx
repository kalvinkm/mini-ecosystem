/* eslint-disable @typescript-eslint/no-explicit-any */
import { blocks, type BlockType } from './blocks'

type Block = {
  type: BlockType
  props: any
}

type Page = {
  blocks: Block[]
}

export function Renderer({ page }: { page: Page }) {
  return (
    <>
      {page.blocks.map((block, index) => {
        const Component = blocks[block.type]

        if (!Component) {
          console.warn(`Bloco não encontrado: ${block.type}`)
          return null
        }

        return <Component key={index} {...block.props} />
      })}
    </>
  )
}
