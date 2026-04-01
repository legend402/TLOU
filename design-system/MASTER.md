# The Last of Us - Design System

## Brand Identity

### Core Concept
后末日生存恐怖游戏的沉浸式体验，体现人性的复杂、生存的挣扎与希望的微光。

### Design Philosophy
- **沉静的力量**：不喧嚣，用质感和细节说话
- **废墟美学**：破败与生命的对抗，霉菌与钢铁的交织
- **电影叙事**：每一页都像游戏过场动画般沉浸
- **信息密度**：丰富的游戏数据，清晰的层次结构

---

## Color Palette

### Primary Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--bg-primary` | `#0a0a0f` | 主背景 - 深邃墨黑 |
| `--bg-secondary` | `#12121a` | 次级背景 - 卡片、区块 |
| `--bg-tertiary` | `#1a1a24` | 三级背景 - 悬停状态 |
| `--bg-elevated` | `#22222e` |  elevated - 模态框、下拉 |

### Accent Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--accent-gold` | `#c9a45c` | 主强调色 - 锈金 |
| `--accent-gold-hover` | `#d4b76a` | 悬停状态 |
| `--accent-gold-muted` | `#8b7355` | 弱化金色 |
| `--accent-red` | `#8b3a3a` | 危险、死亡 |
| `--accent-green` | `#4a7c59` | 生命、免疫 |
| `--accent-blue` | `#3d5a73` | 萤火虫、希望 |

### Text Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--text-primary` | `#f5f5f5` | 主文字 |
| `--text-secondary` | `#a0a0b0` | 次级文字 |
| `--text-muted` | `#6b6b7b` | 弱化文字、元信息 |
| `--text-inverse` | `#0a0a0f` | 反色背景上的文字 |

### Functional Colors
| Token | Hex | Usage |
|-------|-----|-------|
| `--border-subtle` | `#2a2a3a` | 微妙边框 |
| `--border-default` | `#3a3a4a` | 默认边框 |
| `--border-focus` | `#c9a45c` | 焦点状态 |

---

## Typography

### Font Families
```css
--font-heading: 'Noto Serif SC', 'Noto Serif', serif;
--font-body: 'Noto Sans SC', 'Noto Sans', sans-serif;
--font-mono: 'JetBrains Mono', monospace;
```

### Type Scale
| Level | Size | Weight | Usage |
|-------|------|--------|-------|
| H1 | 3rem (48px) | 700 | 页面标题 |
| H2 | 2.25rem (36px) | 600 | 区块标题 |
| H3 | 1.5rem (24px) | 600 | 卡片标题 |
| H4 | 1.25rem (20px) | 500 | 小标题 |
| Body | 1rem (16px) | 400 | 正文 |
| Small | 0.875rem (14px) | 400 | 辅助文字 |
| Caption | 0.75rem (12px) | 400 | 标签、元信息 |

### Typography Patterns
- **标题**：Noto Serif SC，粗体，字母间距微宽
- **正文**：Noto Sans SC，正常字重，行高1.7
- **游戏术语**：使用金色强调
- **死亡角色名**：使用删除线+红色

---

## Spacing System

### Base Unit: 4px
| Token | Value | Usage |
|-------|-------|-------|
| `--space-1` | 4px | 极小间距 |
| `--space-2` | 8px | 图标与文字 |
| `--space-3` | 12px | 紧凑组件内边距 |
| `--space-4` | 16px | 默认间距 |
| `--space-5` | 20px | 中等间距 |
| `--space-6` | 24px | 卡片内边距 |
| `--space-8` | 32px | 区块间距 |
| `--space-10` | 40px | 大区块间距 |
| `--space-12` | 48px | 页面边距 |
| `--space-16` | 64px | 大区块分隔 |
| `--space-20` | 80px | Section padding |
| `--space-24` | 96px | Hero spacing |

### Layout
- **Max Width**: 1400px
- **Page Padding**: 24px (mobile) / 48px (desktop)
- **Content Width**: 800px (reading), 1200px (wide content)

---

## Components

### Buttons

#### Primary Button
```
Background: --accent-gold
Text: --bg-primary
Border: none
Padding: 12px 24px
Border Radius: 4px
Hover: --accent-gold-hover, translateY(-1px)
Transition: all 200ms ease
```

#### Secondary Button
```
Background: transparent
Text: --text-primary
Border: 1px solid --border-default
Padding: 12px 24px
Border Radius: 4px
Hover: background --bg-tertiary, border --accent-gold
```

#### Ghost Button
```
Background: transparent
Text: --text-secondary
Hover: Text --text-primary
```

### Cards

#### Character Card
```
Background: --bg-secondary
Border: 1px solid --border-subtle
Border Radius: 8px
Overflow: hidden
Hover: border-color --accent-gold-muted, translateY(-4px)
Shadow: none (flat design)
Transition: all 300ms ease
```

#### Weapon Card
```
Background: --bg-secondary
Border: 1px solid --border-subtle
Border Radius: 8px
Stats: Mono font, gold accent
Damage bars: Visual bar chart
```

### Navigation

#### Main Nav
```
Background: --bg-primary with blur backdrop
Border Bottom: 1px solid --border-subtle
Height: 64px
Position: Sticky top
Z-Index: 50
```

#### Chapter Timeline
```
Horizontal scroll on mobile
Vertical stepper on desktop
Active: Gold accent line
Completed: Muted gold
Future: Gray
Connector: 2px line
```

### Search

#### Search Input
```
Background: --bg-secondary
Border: 1px solid --border-subtle
Border Radius: 8px
Placeholder: --text-muted
Focus: border --accent-gold, ring
Icon: Left side, --text-muted
```

#### Search Results
```
Background: --bg-elevated
Border: 1px solid --border-default
Border Radius: 12px
Shadow: 0 20px 40px rgba(0,0,0,0.5)
Max Height: 400px
Overflow: auto
```

---

## Animation & Effects

### Micro-interactions
| Effect | Duration | Easing |
|--------|----------|--------|
| Button hover | 200ms | ease-out |
| Card hover | 300ms | cubic-bezier(0.4, 0, 0.2, 1) |
| Page transition | 400ms | ease-in-out |
| Modal open | 300ms | cubic-bezier(0.16, 1, 0.3, 1) |
| Tooltip | 150ms | ease |

### Scroll Effects
- **Parallax**: Subtle background movement (0.5x speed)
- **Fade In**: Elements fade in + translateY(20px) on scroll
- **Progress Bar**: Reading progress at top
- **Sticky Chapter Nav**: Chapter timeline sticks on scroll

### Special Effects
- **Spore Particles**: Subtle floating particles in hero (canvas)
- **Glow**: Gold accent glow on hover (box-shadow)
- **Grain**: Subtle noise texture overlay (5% opacity)

---

## Page Layouts

### Home Page
1. **Hero**: Full viewport, atmospheric background, tagline
2. **Overview**: Game synopsis, quick stats
3. **Feature Grid**: 4-6 key features (Bento grid style)
4. **Chapter Preview**: Timeline preview with CTA
5. **CTA Section**: Start journey

### Character Page
1. **Hero**: Character artwork, name, status
2. **Profile**: Bio, personality traits
3. **Relationships**: Network graph
4. **Appearances**: Chapter timeline

### Chapter Guide Page
1. **Timeline**: Interactive chapter navigation
2. **Chapter Detail**: Current chapter info
3. **Collectibles**: Checklist with locations
4. **Weapons**: Weapons found
5. **Tips**: Strategy notes

### Weapon/Item Page
1. **Grid**: All items in category
2. **Filter**: By type, chapter, stats
3. **Detail Modal**: Full stats on click

### Search Page
1. **Search Bar**: Large, centered
2. **Filters**: Categories, chapters
3. **Results**: Mixed content types
4. **Empty State**: Helpful suggestions

---

## Responsive Breakpoints

| Breakpoint | Width | Changes |
|------------|-------|---------|
| Mobile | < 640px | Single column, compact nav |
| Tablet | 640-1024px | 2 columns, side nav |
| Desktop | 1024-1400px | Full layout |
| Wide | > 1400px | Max-width container |

---

## Accessibility

### Requirements
- WCAG 2.1 AA compliance
- Keyboard navigation support
- Screen reader optimized
- Reduced motion support
- High contrast mode

### Implementation
- Semantic HTML5 elements
- ARIA labels for interactive elements
- Focus visible states
- Alt text for all images
- Color contrast minimum 4.5:1

---

## Asset Guidelines

### Images
- **Hero backgrounds**: 1920x1080 minimum, atmospheric
- **Character portraits**: 600x800, consistent lighting
- **Icons**: 24x24, 1.5px stroke, outlined style
- **Thumbnails**: 400x300, consistent crop

### Image Treatment
- **Color grading**: Desaturated, slight green/brown tint
- **Vignette**: Subtle edge darkening
- **Blur**: Background blur for depth

### Icons
- Use **Lucide React** for UI icons
- Custom icons for game-specific elements (infected types)
- Consistent 24x24 base size

---

## Content Voice

### Tone
- **Serious but not grim**: Respect主题 but maintain readability
- **Informative**: Clear, concise game information
- **Atmospheric**: Occasional flavor text from game

### Language
- **中文为主**: 所有界面文字使用中文
- **英文保留**: 角色名、地名保留英文标注
- **游戏术语**: 使用官方译名

---

## Anti-Patterns to Avoid

- ❌ Bright, saturated colors
- ❌ Heavy gradients and shadows
- ❌ Emoji as icons
- ❌ Generic stock photos
- ❌ Cluttered layouts
- ❌ Flashing animations
- ❌ Auto-playing audio
- ❌ Pop-up interruptions

---

*Design System Version 1.0*
*Last Updated: 2026-03-30*
*Project: The Last of Us - Game Guide Website*
