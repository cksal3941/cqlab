# CQ LAB Design System

## 0. Research Log

- Concrete reference: user-provided editorial clinic landing screenshot. Extracted large type, generous whitespace, section rhythm, and scroll narrative.
- User system: replaced all previous tokens with the requested CQ LAB palette, Pretendard/DM Sans typography, 1280px container, 12-column grid, border-only cards, rounded-md buttons, and mobile fixed CTA.
- Library ownership: shadcn/ui owns buttons, cards, forms, modal fields. Flowbite React owns Navbar and FAQ Accordion only.
- Context docs: Tailwind CSS v4 CSS-first token configuration checked through Context7.

## 1. Atmosphere & Identity

CQ LAB is a precise, academic algorithm and information science institute. The site should feel quiet, rigorous, and conversion-focused: white space first, Deep Navy text second, CQ blue as a controlled signal.

Core language:
- Think Deep. Build Clearly.
- 질문, 탐구, 구조, 설계, 검증, 해결, 성장
- 문제를 읽고, 구조를 찾고, 해결 방법을 설계합니다.

Avoid:
- childish coding-school visuals
- game-like graphics
- claims that compare CQ LAB against ordinary coding academies
- unverifiable achievements
- warm neutral palettes outside the CQ LAB system

## 2. Color

| Role | Token | Value | Ratio |
|---|---|---:|---:|
| Primary Blue | --primary-blue | #0A55E8 | 10% |
| Primary Dark | --primary-dark | #07379F | 10% support |
| Bright Blue | --bright-blue | #1295F2 | 10% support |
| Deep Navy | --deep-navy | #101D3C | 20% |
| Main Text | --main-text | #172033 | 20% |
| Secondary Text | --secondary-text | #667085 | 20% support |
| Light Background | --light-bg | #F5F8FC | 70% support |
| Soft Blue Background | --soft-blue-bg | #EEF5FF | 70% support |
| Border | --border | #DCE5F0 | structure |
| White | --white | #FFFFFF | 70% |

Usage ratio:
- White and light gray: 70%
- Navy and text: 20%
- CQ blue: 10%

## 3. Typography

- Body: Pretendard, Apple SD Gothic Neo, system-ui, sans-serif.
- English point: DM Sans, Pretendard, system-ui, sans-serif.
- Hero Title: desktop 72px, tablet 52px, mobile 40px; weight 500-600; line-height 1.05-1.15; letter-spacing -0.03em.
- Section Title: desktop 52px, tablet 40px, mobile 32px; weight 500-600; line-height 1.2; letter-spacing -0.025em.
- Card Title: desktop 22-28px, mobile 20-24px; weight 600.
- Body Large: 18-20px, line-height 1.7-1.8.
- Body: desktop 18px, mobile 16px, line-height 1.7.
- Desktop minimum font size: 16px. Do not use text below 16px on desktop surfaces, including labels, captions, buttons, form controls, and navigation.
- Eyebrow: desktop 16px, uppercase, letter-spacing 0.12-0.2em, weight 500.
- Number: 72-120px, weight 300-500, low contrast.

## 4. Spacing & Layout

- Base content container: max-width 1280px.
- Wide and asymmetric sections: max-width 1440px.
- Desktop grid: 12 columns, 24px gutter.
- Tablet gutter: 20px.
- Mobile gutter: 16px.
- Horizontal padding: 64px at 1440-1919px, 48px at 1280-1439px, 40px at 1024-1279px, 32px at 768-1023px, 24px at 480-767px, 20px under 480px.
- General section padding: desktop 144px, tablet 96px, mobile 72px.
- Emphasis section padding: desktop 176px, tablet 120px, mobile 96px.
- Label to title: 20px.
- Title to description: 24px.
- Description to CTA: 32px.
- Section heading to content: desktop 64px, tablet 48px, mobile 40px.
- Card gap: desktop 24px, tablet 20px, mobile 16px.
- Card padding: desktop 32px, mobile 24px.
- Long body max width: 680px.

## 5. Components

### Header
- Source: Flowbite React Navbar.
- Desktop: sticky top, white background, thin border, fixed consultation CTA on the right.
- Below 1024px: hamburger menu.
- Mobile: separate bottom fixed CTA.

### Button
- Source: shadcn/ui local Button.
- Radius: 4-8px.
- Primary: 52-56px high, 24-30px horizontal padding, #0A55E8 background, white text, no shadow or very subtle shadow.
- Secondary: white background, 1px blue or gray border.
- Text link: text plus right arrow.

### Card
- Source: shadcn/ui local Card.
- Background: transparent or white.
- Border: 1px solid #DCE5F0.
- Shadow: none.
- Radius: 8-12px.
- Padding: 28-36px.
- Icons: single-color line icons.

### Consultation Form
- Source: shadcn/ui local Input, Select, Textarea, Checkbox, Button, Dialog.
- Fields: parent name, phone, student grade, coding experience, interested course, available time, message, privacy agreement.
- Validation: required fields use native browser validation.
- Success: dialog message after valid submit.

### FAQ
- Source: Flowbite React Accordion.
- Style: border-only white block, no duplicate shadcn disclosure component.

## 6. Motion & Interaction

- Motion is restrained and meaningful.
- Sticky scroll narrative uses CSS sticky positioning, not decorative animation.
- Hover/focus states use color, border, transform, and opacity only.
- Reduced motion disables decorative transition timing.

## 7. Accessibility Constraints & Accepted Debt

- Target WCAG 2.2 AA contrast.
- Every form control has a label.
- Mobile CTA remains reachable without covering form submission.
- Accepted debt: exact address, map URL, phone number, Instagram URL, operating hours, instructor photo, and verified student results must be replaced when the user provides confirmed data.
