import type { ReactNode } from 'react'
import { render } from '@testing-library/react'
import { MantineProvider } from '@mantine/core'

// Mantine components must render inside a MantineProvider, so all tests use
// this helper instead of Testing Library's render directly.
export function renderWithMantine(ui: ReactNode) {
  return render(<MantineProvider>{ui}</MantineProvider>)
}
