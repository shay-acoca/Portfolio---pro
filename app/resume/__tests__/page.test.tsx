import { render, screen } from '@testing-library/react'
import ResumePage from '../page'
import { LanguageProvider } from '@/lib/language-context'

const renderPage = () => render(<LanguageProvider><ResumePage /></LanguageProvider>)

describe('Resume Page', () => {
  it('renders without crashing', () => {
    renderPage()
  })

  it('offers the CV in English, Hebrew and French', () => {
    renderPage()
    for (const file of ['/Shay_Acoca_CV_EN.pdf', '/Shay_Acoca_CV_HE.pdf', '/Shay_Acoca_CV_FR.pdf']) {
      const links = screen.getAllByRole('link').filter((a) => a.getAttribute('href') === file)
      expect(links.length).toBeGreaterThanOrEqual(2) // open + download
      expect(links.some((a) => a.hasAttribute('download'))).toBe(true)
    }
  })

  it('offers the cover letter in English, Hebrew and French', () => {
    renderPage()
    for (const file of ['/Shay_Acoca_Cover_Letter_EN.pdf', '/Shay_Acoca_Cover_Letter_HE.pdf', '/Shay_Acoca_Cover_Letter_FR.pdf']) {
      expect(screen.getAllByRole('link').some((a) => a.getAttribute('href') === file)).toBe(true)
    }
  })
})
