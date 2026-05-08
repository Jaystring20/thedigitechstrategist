import * as React from 'npm:react@18.3.1'
import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Preview,
  Section,
  Text,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const SITE_NAME = 'BuildWithJA'
const BLUEPRINT_URL =
  'https://tzrgumgfqslapzwzazrq.supabase.co/storage/v1/object/public/lead-magnets/professional-builders-blueprint.pdf'

interface BuildersBlueprintDeliveryProps {
  name?: string
}

const BuildersBlueprintDeliveryEmail = ({
  name,
}: BuildersBlueprintDeliveryProps) => {
  const greeting = name ? `Welcome, ${name}!` : 'Welcome, Builder!'

  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>
        Your Professional Builder's Blueprint is ready — start building agency
        in 7 days.
      </Preview>
      <Body style={main}>
        <Container style={container}>
          <Section style={brandBar}>
            <Text style={brandText}>{SITE_NAME}</Text>
            <Text style={brandTagline}>by Jeremiah Adekola</Text>
          </Section>

          <Heading style={h1}>{greeting}</Heading>

          <Text style={lead}>
            Thank you for downloading the{' '}
            <strong>Professional Builder's Blueprint</strong> — your 7-day
            mini-guide to start building agency in the AI age.
          </Text>

          <Text style={text}>
            Tap the button below to download your copy. Block 15–20 minutes a
            day for the next week and work through one section at a time.
          </Text>

          <Section style={buttonWrapper}>
            <Button style={button} href={BLUEPRINT_URL}>
              Download your Blueprint (PDF)
            </Button>
          </Section>

          <Text style={mutedSmall}>
            If the button doesn't work, copy and paste this link into your
            browser:
            <br />
            <span style={linkText}>{BLUEPRINT_URL}</span>
          </Text>

          <Hr style={hr} />

          <Heading as="h2" style={h2}>
            What's inside
          </Heading>
          <Text style={listItem}>
            • Identify the single biggest barrier holding your career back in an
            AI world
          </Text>
          <Text style={listItem}>
            • Apply the 10-Year Question to your current role
          </Text>
          <Text style={listItem}>
            • Run a simple AI Capability Audit to choose tools that move the
            needle
          </Text>
          <Text style={listItem}>
            • Clarify your positioning as a multi-domain professional
          </Text>
          <Text style={listItem}>
            • Design one simple system that makes progress non-negotiable
          </Text>

          <Hr style={hr} />

          <Text style={text}>
            You'll also receive <strong>BuildWithJA Insights</strong> — a
            short, practical newsletter on building agency and future-proof
            careers in the AI age.
          </Text>

          <Text style={signature}>
            Build boldly,
            <br />
            <strong>Jeremiah Adekola</strong>
            <br />
            <span style={mutedSmall}>The DigiTech Strategist</span>
          </Text>
        </Container>
      </Body>
    </Html>
  )
}

export const template = {
  component: BuildersBlueprintDeliveryEmail,
  subject: "Your Professional Builder's Blueprint is here 🛠️",
  displayName: "Builder's Blueprint delivery",
  previewData: { name: 'Jeremiah' },
} satisfies TemplateEntry

// --- Styles (HSL: primary #0052CC, gold #F59E0B, dark navy #0B1B3B) ---
const main = {
  backgroundColor: '#ffffff',
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  margin: 0,
  padding: 0,
}
const container = {
  maxWidth: '560px',
  margin: '0 auto',
  padding: '32px 24px 48px',
}
const brandBar = {
  borderBottom: '3px solid #F59E0B',
  paddingBottom: '12px',
  marginBottom: '28px',
}
const brandText = {
  fontSize: '22px',
  fontWeight: 800,
  color: '#0052CC',
  margin: 0,
  letterSpacing: '-0.5px',
}
const brandTagline = {
  fontSize: '12px',
  color: '#6b7280',
  margin: '2px 0 0',
  textTransform: 'uppercase' as const,
  letterSpacing: '1px',
}
const h1 = {
  fontSize: '26px',
  fontWeight: 700,
  color: '#0B1B3B',
  margin: '0 0 16px',
  lineHeight: '1.25',
}
const h2 = {
  fontSize: '17px',
  fontWeight: 700,
  color: '#0B1B3B',
  margin: '8px 0 12px',
}
const lead = {
  fontSize: '16px',
  color: '#1f2937',
  lineHeight: '1.6',
  margin: '0 0 16px',
}
const text = {
  fontSize: '15px',
  color: '#374151',
  lineHeight: '1.6',
  margin: '0 0 20px',
}
const listItem = {
  fontSize: '14px',
  color: '#374151',
  lineHeight: '1.55',
  margin: '0 0 8px',
}
const buttonWrapper = {
  textAlign: 'center' as const,
  margin: '8px 0 24px',
}
const button = {
  backgroundColor: '#0052CC',
  color: '#ffffff',
  fontSize: '16px',
  fontWeight: 700,
  textDecoration: 'none',
  padding: '14px 28px',
  borderRadius: '8px',
  display: 'inline-block',
}
const linkText = {
  color: '#0052CC',
  wordBreak: 'break-all' as const,
}
const mutedSmall = {
  fontSize: '12px',
  color: '#6b7280',
  lineHeight: '1.5',
  margin: '0 0 8px',
}
const hr = {
  borderColor: '#e5e7eb',
  margin: '28px 0',
}
const signature = {
  fontSize: '14px',
  color: '#374151',
  lineHeight: '1.6',
  margin: '24px 0 0',
}
