# Environment Variables Setup Guide

This guide explains how to configure environment variables for the Kimova.ai website.

## Quick Start

1. **Copy the example file:**
   ```bash
   cp .env.example .env.local
   ```

2. **Edit `.env.local`** with your actual values

3. **Restart the development server:**
   ```bash
   npm run dev
   ```

## Environment Variables Reference

### Company Information
| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_COMPANY_NAME` | Company display name | Yes | `Kimova AI` |
| `NEXT_PUBLIC_COMPANY_LEGAL_NAME` | Legal entity name | Yes | `Kimova AI OÜ` |
| `NEXT_PUBLIC_COMPANY_TAGLINE` | Company tagline | Yes | `Leading AI Financial Auditing & Risk Advisory` |
| `NEXT_PUBLIC_COMPANY_DESCRIPTION` | Company description | Yes | Full description text |
| `NEXT_PUBLIC_COMPANY_REGISTRATION_NUMBER` | Registration number | No | `12345678` |
| `NEXT_PUBLIC_COMPANY_ADDRESS` | Physical address | No | `123 Business Street, Tallinn, Estonia` |
| `NEXT_PUBLIC_COMPANY_COUNTRY` | Country | No | `Estonia` |

### Website Configuration
| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_SITE_URL` | Base website URL | Yes | `https://kimova.ai` |
| `NEXT_PUBLIC_SITE_TITLE` | Site title (SEO) | Yes | `Kimova AI | Leading AI Financial Auditing` |
| `NEXT_PUBLIC_SITE_DESCRIPTION` | Site description (SEO) | Yes | Full description text |

### Contact Information
| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_CONTACT_EMAIL` | General contact email | Yes | `contact@kimova.ai` |
| `NEXT_PUBLIC_SUPPORT_EMAIL` | Support email | Yes | `hello@kimova.ai` |
| `NEXT_PUBLIC_INFO_EMAIL` | Info email | Yes | `info@kimova.ai` |
| `NEXT_PUBLIC_PRIVACY_EMAIL` | Privacy inquiries email | Yes | `privacy@kimova.ai` |
| `NEXT_PUBLIC_DPO_EMAIL` | Data Protection Officer email | Yes | `dpo@kimova.ai` |
| `NEXT_PUBLIC_CONTACT_PHONE` | Contact phone number | Yes | `+1 (800) 555-0199` |

### Social Media Links
| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_SOCIAL_LINKEDIN` | LinkedIn profile URL | No | `https://linkedin.com/company/kimova-ai` |
| `NEXT_PUBLIC_SOCIAL_TWITTER` | Twitter/X profile URL | No | `https://twitter.com/kimova_ai` |
| `NEXT_PUBLIC_SOCIAL_FACEBOOK` | Facebook page URL | No | `https://facebook.com/kimova.ai` |
| `NEXT_PUBLIC_SOCIAL_INSTAGRAM` | Instagram profile URL | No | `https://instagram.com/kimova.ai` |
| `NEXT_PUBLIC_SOCIAL_YOUTUBE` | YouTube channel URL | No | `https://youtube.com/@kimova-ai` |
| `NEXT_PUBLIC_SOCIAL_GITHUB` | GitHub organization URL | No | `https://github.com/kimova-ai` |

### SEO & Metadata
| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_SEO_KEYWORDS` | SEO keywords (comma-separated) | No | `AI Audit, Financial Auditing, ISO 42001` |
| `NEXT_PUBLIC_OG_IMAGE_PATH` | Open Graph image path | No | `/images/og-image.png` |
| `NEXT_PUBLIC_TWITTER_HANDLE` | Twitter handle | No | `@kimova_ai` |

### Analytics
| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics ID | No | `G-XXXXXXXXXX` |
| `NEXT_PUBLIC_BING_TAG_ID` | Bing Webmaster Tools ID | No | `XXXXXXXXXX` |

### YouTube
| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_YOUTUBE_INTRO_VIDEO_ID` | Intro video ID | No | `f4PHTb6T5T4` |
| `NEXT_PUBLIC_YOUTUBE_INTRO_THUMBNAIL` | Video thumbnail path | No | `/images/intro-kimova-thumbnail.jpg` |

### Feature Flags
| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_ENABLE_BLOG` | Enable blog feature | No | `true` |
| `NEXT_PUBLIC_ENABLE_NEWSLETTER` | Enable newsletter | No | `true` |
| `NEXT_PUBLIC_ENABLE_CHAT` | Enable chat feature | No | `false` |


### Formspree Configuration
| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_FORMSPREE_CONTACT_ID` | Formspree contact form ID | YES | `true` |
| `NEXT_PUBLIC_FORMSPREE_DEMO_ID` | Formspree demo form ID | NO | `true` |

### Schedule a DEMO
| Variable | Description | Required | Example |
|----------|-------------|----------|---------|
| `NEXT_PUBLIC_DEMO_MEETING_LINK` | Schedule a demo meeting link | YES | `true` |

## Usage in Code

All environment variables are accessed through the centralized configuration module:

```typescript
import { company, site, contact, social, seo, analytics, youtube, features } from '@/config/env';

// Company information
console.log(company.name); // "Kimova AI"
console.log(company.description); // Full description

// Website configuration
console.log(site.url); // "https://kimova.ai"
console.log(site.title); // Site title

// Contact information
console.log(contact.email); // "contact@kimova.ai"
console.log(contact.phone); // "+1 (800) 555-0199"

// Social media
console.log(social.linkedin); // LinkedIn URL
console.log(social.twitter); // Twitter URL

// SEO
console.log(seo.keywords); // Comma-separated keywords
console.log(seo.ogImagePath); // OG image path

// Analytics
console.log(analytics.gaId); // Google Analytics ID
console.log(analytics.bingId); // Bing ID

// YouTube
console.log(youtube.introVideoId); // Video ID
console.log(youtube.introThumbnail); // Thumbnail path

// Feature flags
if (features.blog) {
  // Blog is enabled
}
```

## Important Notes

- **Never commit `.env.local`** to version control
- All variables prefixed with `NEXT_PUBLIC_` are exposed to the browser
- Required variables will throw an error if missing
- Optional variables have sensible defaults
- Restart the dev server after changing environment variables

## Deployment

For production deployments, set environment variables in your hosting platform:

### Vercel
1. Go to Project Settings → Environment Variables
2. Add all required variables
3. Redeploy

### Netlify
1. Go to Site Settings → Build & deploy → Environment
2. Add all required variables
3. Trigger a new deploy

### Other Platforms
Consult your platform's documentation for setting environment variables.
