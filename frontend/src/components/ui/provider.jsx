'use client'
import {
	ChakraProvider,
	defineConfig,
	defaultConfig,
	defaultSystem,
	createSystem,
} from '@chakra-ui/react'
import { ColorModeProvider } from './color-mode'
export function Provider(props) {
  return (
    <ChakraProvider value={defaultSystem}>
      <ColorModeProvider {...props} />
    </ChakraProvider>
  )
}