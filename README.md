# Twacha - SkinSense AI

> An environment-responsive skincare and cosmetic guidance platform designed for the diversity of Indian skin tones and regional climates.

**Twacha** means "skin" in Sanskrit. The project reimagines traditional fixed skincare routines as a dynamic, preventive, and personalized daily system. It combines live environmental exposure, individual skin profiles, and adaptive recommendations to help users understand **what to apply, when to apply it, and why**.

<div align="center">

**[View Prototype](https://kartikeymall-fantastic-train.vercel.app/)** · **[Problem and Vision](#problem-and-vision)** · **[Features](#key-features)** · **[Roadmap](#product-roadmap)** · **[Setup](#getting-started)**

</div>

## Project Context

Traditional skincare routines are usually static, even though UV intensity, air pollution, humidity, heat, and seasonal exposure continuously change. Environmental stressors can contribute to oxidative stress, barrier disruption, pigmentation, acne, dullness, and premature visible ageing.

Skin needs also vary across Indian regions and across individual skin tones, types, sensitivities, lifestyles, and existing routines. Twacha was created to make personalized, preventive skincare more accessible while encouraging responsible product use and reducing unnecessary consumption.

This repository contains the initial web MVP built for the **L'Oreal Sustainability Challenge 2026** and as a foundation for a potential consumer startup.

## Problem and Vision

### The problem

- Fixed routines do not respond to changing daily exposure.
- Generic skincare advice ignores regional climate patterns and individual skin needs.
- Indian consumers face limited context for pollution, UV, pigmentation, acne, undertone, and makeup shade.
- Product discovery is often disconnected from skin type, price, scientific need, and verified community experience.
- Excessive product use and overconsumption contribute to cost, waste, and avoidable skin irritation.

### The vision

Twacha aims to move skincare from reactive, trend-driven decisions toward a simple preventive routine that adapts to real-time conditions and evolves with the user.

The experience follows four stages:

```text
Sense -> Personalize -> Adapt -> Explain
```

1. **Sense** - Read environmental signals including UV, AQI, temperature, humidity, and weather.
2. **Personalize** - Build a profile using skin type, tone, undertone, concerns, region, lifestyle, and existing products.
3. **Adapt** - Interpret daily risks and user needs to create a practical routine.
4. **Explain** - Show the exact step, application time, priority, and reason behind each recommendation.

## Key Features

### Environment-responsive dashboard

- Live UV index
- Air quality index
- Temperature and humidity
- Hour-by-hour environmental planning
- Regional Indian climate guidance

### Personalized skin profile

- Skin types: oily, dry, combination, sensitive, and normal
- Multiple concerns: pigmentation, acne, ageing, dehydration, and dullness
- Indian skin-tone and undertone ranges
- Regional exposure: North, West, South, East, and Coastal India

### Adaptive daily routine

- Morning and evening steps
- SPF strength adapted to UV
- Hydration and barrier support adapted to humidity
- Antioxidant and cleansing guidance adapted to pollution
- Clear explanations for every recommendation

### Routine streaks and progress

- Daily step completion
- Routine completion percentage
- Weekly consistency view
- Current streak and longest streak
- Progress stored in the user's browser in the MVP

### SkinSense helper

A conversational helper that answers practical questions about:

- Sunscreen and reapplication
- Pollution protection
- Pigmentation support
- Routine order
- Daily skin-care concerns

The production helper will use validated knowledge sources, explain uncertainty, and recommend dermatologist consultation for persistent or concerning symptoms.

### Photo analysis prototype

The profile supports an in-browser photo workflow for users to upload or capture a face image in natural light.

The prototype estimates:

- Cosmetic shade range
- Warm, cool, or neutral undertone direction
- Suitable base and concealer direction
- Skin finish needs such as matte, satin, or hydrating

Photos are processed locally in the browser for the MVP. No server-side image storage is implemented.

**This is a cosmetic demonstration, not a medical diagnosis or a substitute for professional dermatology advice.**

### Product discovery

- Recommended products matched to selected concerns
- Price display
- Ingredient-led benefits
- Match reasons
- Rating and review counts
- Expandable community review previews
- Skin-type and shade compatibility filters

Product names and prices in the demo are illustrative and will require verified catalog, inventory, brand-partnership, and affiliate or marketplace data in production.

## Screenshots

| Dashboard | Weather | Recommendations |
| --- | --- | --- |
| ![Dashboard screenshot](screenshots/dashboard.png) | ![Weather screenshot](screenshots/weather.png) | ![Product recommendations screenshot](screenshots/recommendations.png) |

Live demo: [Twacha on Vercel](https://kartikeymall-fantastic-train.vercel.app/).

## India-focused approach

The platform is intentionally not modeled around a single Indian skin tone or climate.

Planned improvements include:

- Regional climate profiles for major Indian states and cities
- Diverse Fitzpatrick and undertone representation
- Monsoon, winter, summer, and air-pollution seasonal modes
- Formula compatibility for Indian heat and humidity
- Inclusive shade recommendations across makeup ranges
- Vernacular language support
- Affordable product alternatives across multiple price bands
- Dermatologist-reviewed recommendations

## Technology

| Area | Technology |
| --- | --- |
| Frontend | React 19 |
| Language | TypeScript |
| Build tool | Vite |
| Styling | Custom CSS |
| Icons | Lucide React |
| Local state | React hooks |
| Browser storage | localStorage |
| Live weather | Open-Meteo APIs |
| Photo prototype | Browser Canvas API |

## Architecture Direction

The current MVP is frontend-only and uses demo responses. The production architecture will separate:

- Authentication and user profile
- Consent and secure image handling
- Weather and air-quality ingestion
- Skin and makeup recommendation engine
- Dermatology knowledge and safety rules
- Product catalog and pricing
- Community ratings and moderation
- Teledermatology and referral options
- Analytics for product waste reduction

```text
Client
  -> Profile and consent
  -> Environmental API gateway
  -> Recommendation service
  -> Verified product catalog
  -> Community review service

AI/Rules service
  -> Safety filters
  -> Environmental risk model
  -> Skin condition model
  -> Product compatibility ranking
  -> Explanation generator
```

## User flow

1. Create or update a skin profile.
2. Allow location access or enter a city.
3. Review today's UV, pollution, temperature, and humidity.
4. Complete a personalized morning and evening routine.
5. Track the streak and routine consistency.
6. Ask the helper about the routine or concerns.
7. Add a natural-light photo for cosmetic shade guidance.
8. Explore compatible products, prices, benefits, and community reviews.

## Product Roadmap

### Phase 1 - MVP

- [x] Responsive Gen Z interface
- [x] Environmental dashboard
- [x] Regional and skin-tone profile
- [x] Multi-select concerns
- [x] Adaptive daily routine
- [x] Streak tracking
- [x] Skin-care helper prototype
- [x] Browser photo shade prototype
- [x] Product discovery and review UI

### Phase 2 - Personalization

- [ ] Real location-based weather and AQI data
- [ ] Hourly routine updates
- [ ] Existing-product and ingredient conflict checking
- [ ] Allergy and sensitivity controls
- [ ] Makeup shade matching using a validated dataset
- [ ] Face-region and finish analysis
- [ ] Price filters and affordable alternatives
- [ ] Account-based streak synchronization

### Phase 3 - Trust and commerce

- [ ] Dermatologist-reviewed routines
- [ ] Dermatologist referral workflow
- [ ] Verified buyer and moderated reviews
- [ ] Brand-partnered product catalog
- [ ] Live pricing and inventory
- [ ] Product availability by region
- [ ] Ingredient safety and recall alerts
- [ ] Affiliate or marketplace integration

### Phase 4 - Sustainability

- [ ] Product overlap and unnecessary purchase detection
- [ ] Refill and low-waste recommendations
- [ ] Reusable and recyclable packaging indicators
- [ ] Routine expiry and product usage tracking
- [ ] Waste-prevention impact dashboard
- [ ] Ethical sourcing and cruelty-free filters

## Safety and Responsible AI

Twacha is being designed around responsible cosmetic guidance rather than automated medical diagnosis.

- No photograph leaves the browser in the current prototype.
- Recommendations should complement rather than replace medical advice.
- Persistent pain, lesions, severe rashes, or sudden skin changes require professional care.
- AI explanations should identify uncertainty and evidence sources.
- Shade matching must support diverse skin tones and avoid biased datasets.
- Product claims require validation against applicable Indian regulations and brand evidence.
- Review systems need verified-purchase, abuse, and moderation safeguards.

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install

```bash
npm install
```

### Run locally

```bash
npm run dev
```

Open `http://localhost:5173`.

### Create a production build

```bash
npm run build
```

The generated static application is placed in `dist/`.

### Preview the production build

```bash
npm run preview
```

## Project Structure

```text
src/
  App.tsx       Application views and interaction logic
  App.css       Dashboard, profile, products, weather, and chat styles
  index.css     Global styles and design variables
  main.tsx      React entry point
public/         Static assets
dist/           Generated production build
```

## Development Status

This repository is an interactive design and functionality prototype. The AI assistant, photo shade estimate, routine engine, environmental data, and product reviews currently demonstrate user flows rather than represent a medically or commercially validated production system.

## Sustainability Mission

The intended sustainability plan includes:

- Recommending fewer, more suitable products
- Preventing duplicate routine steps
- Encouraging responsible repurchasing
- Highlighting refillable and low-waste formats
- Making product use and expiration visible
- Supporting environmental awareness alongside personal skin health

## Contributing

Contributions are welcome. Useful areas include:

- Accessibility and responsive design
- Indian climate datasets
- Dermatology and environmental science review
- Inclusive skin-tone datasets
- API integrations
- Product catalog normalization
- Review moderation
- Testing and internationalization

Please open an issue before submitting substantial changes so scope and safety expectations can be discussed.

## Disclaimer

Twacha is a portfolio and challenge prototype. It does not provide medical advice, diagnosis, or prescription. Cosmetic shade estimates may be affected by camera, lighting, and screen calibration. Product details should be independently verified before purchase or use.

## Author

**Kartikey Mall**

Built as a software and product prototype for the L'Oreal Sustainability Challenge 2026 and future startup exploration.
