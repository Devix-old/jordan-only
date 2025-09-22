import { render, screen } from '@testing-library/react'
import Home from '../src/app/page'
import { CartProvider } from '../src/context/CartContext'

// Mock CSS import
jest.mock('../src/app/globals.css', () => ({}))

const renderWithCartProvider = (component) => {
  return render(
    <CartProvider>
      {component}
    </CartProvider>
  )
}

describe('Home Page', () => {
  it('renders the home page', () => {
    const { container } = renderWithCartProvider(<Home />)
    
    // Check if the main div is rendered
    const homeDiv = container.firstChild
    expect(homeDiv).toBeInTheDocument()
    expect(homeDiv.tagName).toBe('DIV')
  })

  it('has the correct structure with header and content', () => {
    const { container } = renderWithCartProvider(<Home />)
    
    // Check if the page has proper structure
    const homeDiv = container.firstChild
    expect(homeDiv).toBeInTheDocument()
    expect(homeDiv.children.length).toBeGreaterThan(0)
  })

  it('renders header component', () => {
    renderWithCartProvider(<Home />)
    
    // Check if header is rendered (JordanOnly logo should be present)
    const logos = screen.getAllByText('JordanOnly')
    expect(logos.length).toBeGreaterThan(0)
    expect(logos[0]).toBeInTheDocument()
  })
})
