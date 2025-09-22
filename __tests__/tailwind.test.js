import { render, screen } from '@testing-library/react'

// Test component to verify Tailwind CSS classes
const TailwindTestComponent = () => {
  return (
    <div data-testid="tailwind-test">
      <div className="bg-blue-500 text-white p-4 rounded-lg shadow-md">
        <h1 className="text-2xl font-bold mb-2">Tailwind Test</h1>
        <p className="text-sm opacity-75">Testing Tailwind CSS functionality</p>
        <button className="mt-4 px-4 py-2 bg-green-500 hover:bg-green-600 rounded transition-colors">
          Test Button
        </button>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-red-100 p-2">Grid Item 1</div>
        <div className="bg-blue-100 p-2">Grid Item 2</div>
      </div>
      <div className="flex justify-between items-center mt-4">
        <span className="text-xs">Flex Start</span>
        <span className="text-lg font-semibold">Flex End</span>
      </div>
    </div>
  )
}

describe('Tailwind CSS Integration', () => {
  it('renders component with Tailwind classes', () => {
    render(<TailwindTestComponent />)
    
    const testDiv = screen.getByTestId('tailwind-test')
    expect(testDiv).toBeInTheDocument()
  })

  it('applies background color classes', () => {
    render(<TailwindTestComponent />)
    
    const blueDiv = screen.getByText('Tailwind Test').closest('div')
    expect(blueDiv).toHaveClass('bg-blue-500')
  })

  it('applies text styling classes', () => {
    render(<TailwindTestComponent />)
    
    const heading = screen.getByText('Tailwind Test')
    expect(heading).toHaveClass('text-2xl', 'font-bold', 'mb-2')
    
    const paragraph = screen.getByText('Testing Tailwind CSS functionality')
    expect(paragraph).toHaveClass('text-sm', 'opacity-75')
  })

  it('applies layout classes correctly', () => {
    render(<TailwindTestComponent />)
    
    const button = screen.getByText('Test Button')
    expect(button).toHaveClass('mt-4', 'px-4', 'py-2', 'bg-green-500', 'hover:bg-green-600', 'rounded', 'transition-colors')
  })

  it('applies grid layout classes', () => {
    render(<TailwindTestComponent />)
    
    const gridItem1 = screen.getByText('Grid Item 1')
    const gridItem2 = screen.getByText('Grid Item 2')
    
    expect(gridItem1).toHaveClass('bg-red-100', 'p-2')
    expect(gridItem2).toHaveClass('bg-blue-100', 'p-2')
  })

  it('applies flexbox classes', () => {
    render(<TailwindTestComponent />)
    
    const flexStart = screen.getByText('Flex Start')
    const flexEnd = screen.getByText('Flex End')
    
    expect(flexStart).toHaveClass('text-xs')
    expect(flexEnd).toHaveClass('text-lg', 'font-semibold')
  })

  it('verifies responsive and utility classes', () => {
    render(<TailwindTestComponent />)
    
    const mainDiv = screen.getByText('Tailwind Test').closest('div')
    expect(mainDiv).toHaveClass('text-white', 'p-4', 'rounded-lg', 'shadow-md')
  })
})

