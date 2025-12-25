/**
 * Centralized Environment Configuration
 * 
 * This module provides type-safe access to all environment variables.
 * It validates required variables and provides helpful error messages.
 */

// Helper function to get required env variable
function getRequiredEnv(key: string, defaultValue?: string): string {
    const value = process.env[key] || defaultValue;
    if (!value) {
        throw new Error(
            `Missing required environment variable: ${key}\n` +
            `Please add it to your .env.local file. See .env.example for reference.`
        );
    }
    return value;
}

// Helper function to get optional env variable
function getOptionalEnv(key: string, defaultValue: string = ''): string {
    return process.env[key] || defaultValue;
}

// ============================================
// COMPANY CONFIGURATION
// ============================================
export const company = {
    name: getRequiredEnv('NEXT_PUBLIC_COMPANY_NAME', 'Kimova AI'),
    legalName: getRequiredEnv('NEXT_PUBLIC_COMPANY_LEGAL_NAME', 'Kimova AI OÜ'),
    tagline: getRequiredEnv('NEXT_PUBLIC_COMPANY_TAGLINE', 'Leading AI Financial Auditing & Risk Advisory'),
    description: getRequiredEnv(
        'NEXT_PUBLIC_COMPANY_DESCRIPTION',
        'Expert financial auditing, tax consulting, and risk advisory services powered by intelligent AI infrastructure. Ensure compliance and security in the AI era.'
    ),
    registrationNumber: getOptionalEnv('NEXT_PUBLIC_COMPANY_REGISTRATION_NUMBER', '12345678'),
    address: getOptionalEnv('NEXT_PUBLIC_COMPANY_ADDRESS', '123 Business Street, Tallinn, Estonia'),
    country: getOptionalEnv('NEXT_PUBLIC_COMPANY_COUNTRY', 'Estonia'),
} as const;

// ============================================
// WEBSITE CONFIGURATION
// ============================================
export const site = {
    url: getRequiredEnv('NEXT_PUBLIC_SITE_URL', 'https://kimova.ai'),
    title: getRequiredEnv('NEXT_PUBLIC_SITE_TITLE', 'Kimova AI | Leading AI Financial Auditing & Risk Advisory'),
    description: getRequiredEnv(
        'NEXT_PUBLIC_SITE_DESCRIPTION',
        'Expert financial auditing, tax consulting, and risk advisory services powered by intelligent AI infrastructure. Ensure compliance and security in the AI era.'
    ),
} as const;

// ============================================
// CONTACT CONFIGURATION
// ============================================
export const contact = {
    email: getRequiredEnv('NEXT_PUBLIC_CONTACT_EMAIL', 'contact@kimova.ai'),
    supportEmail: getRequiredEnv('NEXT_PUBLIC_SUPPORT_EMAIL', 'hello@kimova.ai'),
    infoEmail: getRequiredEnv('NEXT_PUBLIC_INFO_EMAIL', 'info@kimova.ai'),
    privacyEmail: getRequiredEnv('NEXT_PUBLIC_PRIVACY_EMAIL', 'privacy@kimova.ai'),
    dpoEmail: getRequiredEnv('NEXT_PUBLIC_DPO_EMAIL', 'dpo@kimova.ai'),
    phone: getRequiredEnv('NEXT_PUBLIC_CONTACT_PHONE', '+1 (800) 555-0199'),
} as const;

// ============================================
// SOCIAL MEDIA CONFIGURATION
// ============================================
export const social = {
    linkedin: getOptionalEnv('NEXT_PUBLIC_SOCIAL_LINKEDIN', 'https://linkedin.com/company/kimova-ai'),
    twitter: getOptionalEnv('NEXT_PUBLIC_SOCIAL_TWITTER', 'https://twitter.com/kimova_ai'),
    facebook: getOptionalEnv('NEXT_PUBLIC_SOCIAL_FACEBOOK', 'https://facebook.com/kimova.ai'),
    instagram: getOptionalEnv('NEXT_PUBLIC_SOCIAL_INSTAGRAM', 'https://instagram.com/kimova.ai'),
    youtube: getOptionalEnv('NEXT_PUBLIC_SOCIAL_YOUTUBE', 'https://youtube.com/@kimova-ai'),
    github: getOptionalEnv('NEXT_PUBLIC_SOCIAL_GITHUB', 'https://github.com/kimova-ai'),
} as const;

// ============================================
// SEO CONFIGURATION
// ============================================
export const seo = {
    keywords: getOptionalEnv('NEXT_PUBLIC_SEO_KEYWORDS', 'AI Audit, Financial Auditing, ISO 42001, AI Compliance, Risk Advisory'),
    ogImagePath: getOptionalEnv('NEXT_PUBLIC_OG_IMAGE_PATH', '/images/og-image.png'),
    twitterHandle: getOptionalEnv('NEXT_PUBLIC_TWITTER_HANDLE', '@kimova_ai'),
} as const;

// ============================================
// ANALYTICS CONFIGURATION
// ============================================
export const analytics = {
    gaId: getOptionalEnv('NEXT_PUBLIC_GA_MEASUREMENT_ID'),
    bingId: getOptionalEnv('NEXT_PUBLIC_BING_TAG_ID'),
} as const;

// ============================================
// YOUTUBE CONFIGURATION
// ============================================
export const youtube = {
    introVideoId: getOptionalEnv('NEXT_PUBLIC_YOUTUBE_INTRO_VIDEO_ID', 'f4PHTb6T5T4'),
    introThumbnail: getOptionalEnv('NEXT_PUBLIC_YOUTUBE_INTRO_THUMBNAIL', '/images/intro-kimova-thumbnail.jpg'),
} as const;

// ============================================
// FEATURE FLAGS
// ============================================
export const features = {
    blog: getOptionalEnv('NEXT_PUBLIC_ENABLE_BLOG', 'true') === 'true',
    newsletter: getOptionalEnv('NEXT_PUBLIC_ENABLE_NEWSLETTER', 'true') === 'true',
    chat: getOptionalEnv('NEXT_PUBLIC_ENABLE_CHAT', 'false') === 'true',
} as const;


// ============================================
// Formspree Configuration
// ============================================
export const formspree = {
    contact: getOptionalEnv('NEXT_PUBLIC_FORMSPREE_CONTACT_ID', 'XXXXX'),
    demo: getOptionalEnv('NEXT_PUBLIC_FORMSPREE_DEMO_ID', 'XXXXX'),

} as const;


// ============================================
// Schedule a DEMO
// ============================================
export const demo_meeting = {
    link: getOptionalEnv('NEXT_PUBLIC_DEMO_MEETING_LINK', '#'),
} as const;



// ============================================
// COMBINED CONFIG EXPORT
// ============================================
export const config = {
    company,
    site,
    contact,
    social,
    seo,
    analytics,
    youtube,
    features,
    demo_meeting,
    formspree
} as const;

export default config;
