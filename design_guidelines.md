# Big O Notation Complexity Visualizer - Design Guidelines

## Design Approach

**Selected Framework**: Modern glassomorphic design combining frosted glass aesthetics with data visualization best practices. Features semi-transparent panels with backdrop blur, gradient backgrounds, and subtle glass-like borders creating a contemporary, premium feel while maintaining educational clarity.

**Core Principle**: "Clarity Through Visual Hierarchy with Glass Aesthetics" - every element serves to make complex algorithmic concepts immediately understandable through progressive disclosure, intuitive interaction, and beautiful frosted glass effects that create visual depth and sophistication.

## Layout Architecture

**Single-Page Dashboard Layout**
- Full viewport application (100vh) with fixed positioning
- Two-zone structure: Control Panel (top) + Visualization Canvas (bottom)
- Control panel: Fixed height section (approximately 15-20% of viewport)
- Chart area: Remaining space with responsive scaling

**Spacing System**
Primary units: Tailwind's 4, 6, 8, 12, 16 scale
- Component padding: p-6 to p-8
- Section gaps: gap-4 to gap-6
- Container margins: mx-8 to mx-12 on desktop, mx-4 on mobile
- Chart margins: Generous padding (p-8 to p-12) for breathing room around visualization

## Typography Hierarchy

**Font Stack**
- Primary: 'Inter' or 'IBM Plex Sans' - clean, technical readability
- Monospace: 'JetBrains Mono' or 'Fira Code' - for Big O notation display and numeric values

**Type Scale**
- Page Title: text-3xl to text-4xl, font-bold (if included)
- Current N Value Display: text-5xl to text-6xl, font-bold - prominent and dynamic
- Big O Labels: text-lg, font-semibold with monospace
- Complexity Values: text-base, monospace for numerical precision
- Helper Text: text-sm for axis labels and legends

## Component Library

### Control Panel
**Slider Component**
- Full-width slider with large, accessible touch target
- Height: h-2 for track, h-6 for thumb
- Range: 1-100 with smooth continuous values
- Real-time value display above/beside slider in large typography
- Step indicators at key intervals (1, 25, 50, 75, 100) beneath slider
- Responsive: Full width on mobile, max-w-4xl centered on desktop

**Value Display Card**
- Centered above slider showing current n value
- Large typography (text-6xl) for immediate recognition
- Supporting text: "n = " prefix in lighter weight
- Subtle border or contained background to distinguish from chart

### Visualization Canvas

**Chart Container**
- Responsive SVG or canvas implementation
- Maintains aspect ratio across viewport sizes
- Grid system: Subtle gridlines for reference (both x and y axes)
- Axes with clear labels and scale markers
- Dynamic y-axis that adjusts based on visible complexity values

**Complexity Curves**
Eight distinct curves representing:
1. O(1) - Constant
2. O(log n) - Logarithmic
3. O(n) - Linear
4. O(n log n) - Linearithmic
5. O(n²) - Quadratic
6. O(n³) - Cubic
7. O(2^n) - Exponential
8. O(n!) - Factorial (may need logarithmic y-scale for visibility)

**Line Styling**
- Stroke width: 2-3px for visibility
- Smooth curves using bezier interpolation
- Each complexity gets visually distinct treatment through stroke patterns if needed

**Active Point Indicators**
- Circular markers at current n position on each curve
- Size: 8-12px diameter
- Animated pulse effect for current position
- Connected to hover state for interactive exploration

### Legend & Information Panel

**Legend Component**
- Fixed position (top-right or bottom-left of chart)
- Semi-transparent background for readability over chart
- Each notation displayed with:
  - Visual indicator (line sample matching curve)
  - Big O notation in monospace
  - Plain language descriptor (e.g., "Constant", "Logarithmic")
- Compact grid layout: 2 columns × 4 rows or 4 columns × 2 rows depending on space

**Complexity Value Table** (Optional contextual display)
- Table showing exact values for each Big O at current n
- Columns: Notation | Value | Growth Rate
- Monospace numbers for alignment
- Scientific notation for extremely large values

## Interaction Patterns

**Slider Interaction**
- Click anywhere on track to jump to value
- Drag thumb for continuous control
- Keyboard support: Arrow keys for fine control (±1), Page Up/Down for larger jumps (±10)
- Smooth transitions: 150-200ms easing for value changes

**Chart Interactions**
- Hover over curves to highlight specific complexity
- Display tooltip showing exact value at hover point
- Click legend items to toggle curve visibility
- No zoom or pan - fixed scale optimized for n=1 to n=100

**Responsive Behavior**
- Desktop (lg): Side-by-side legend and full chart width
- Tablet (md): Stacked legend below chart, optimized spacing
- Mobile: Simplified legend, larger touch targets for slider

## Animation Strategy

**Purposeful Motion Only**
- Curve drawing: Animate only on initial load (1-2 second stagger effect introducing each complexity)
- Active point: Subtle pulse (1.5s loop) to draw attention to current position
- Value transitions: Quick fade (100ms) when n changes
- Slider thumb: Smooth follow of user input with slight momentum

**Performance Considerations**
- Use CSS transforms for animations
- RequestAnimationFrame for slider-driven updates
- Debounce rapid slider movements to optimize render cycles

## Accessibility

**Keyboard Navigation**
- Full slider control via keyboard
- Tab order: Slider → Legend items → (if present) additional controls
- Focus indicators with high contrast outline

**Screen Reader Support**
- ARIA labels for slider: "Algorithm complexity input, n value from 1 to 100"
- Live region announcing current n value and visible complexities
- Alt text for chart canvas with data summary

**Visual Accessibility**
- High contrast ratios for text and chart elements
- Legend provides non-color identification
- Multiple visual encodings: line style + position + labels

## Technical Specifications

**Chart Library Recommendation**
- Use Chart.js, D3.js, or Recharts for robust visualization
- SVG preferred for crisp scaling and accessibility
- Responsive container with maintainAspectRatio

**Mathematical Precision**
- Display factorial values up to reasonable limits (n≤20 for factorials before overflow)
- Use logarithmic y-scale option for managing extreme value ranges
- Round displayed values appropriately (2-3 significant figures)

## Images
No hero images or decorative imagery required. This is a functional data visualization tool where the interactive chart IS the hero element. The visualization itself provides all necessary visual interest.