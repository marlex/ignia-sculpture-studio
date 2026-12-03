/// <reference types="npm:@types/react@18.3.1" />
import * as React from 'npm:react@18.3.1'
import { Body, Button, Container, Head, Heading, Html, Img, Preview, Text } from 'npm:@react-email/components@0.0.22'

const LOGO_URL = 'https://igniainstitution.com/ignia-logo-email.png'
const DEFAULT_LINK = 'https://igniainstitution.com/publicar'
import type { TemplateEntry } from './registry.ts'

interface Props {
  name?: string
  title?: string
  reason?: string
  link?: string
}

// This email is always sent in English, regardless of the artist's saved
// language, per explicit instruction.
const Email = ({ name = '', title = '', reason = '', link = DEFAULT_LINK }: Props) => {
  const greetingName = name || 'there'
  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>{`About your work "${title}"`}</Preview>
      <Body style={main}>
        <Container style={container}>
          <Img src={LOGO_URL} alt="Ignia Institution" width="120" height="34" style={logo} />
          <Heading style={h1}>About "{title}"</Heading>
          <Text style={text}>Hi {greetingName}, thank you for submitting "{title}" to Ignia Institution.</Text>
          <Text style={text}>
            After reviewing it, we're not able to publish it as it is right now. Here's why:
          </Text>
          <Text style={quote}>{reason}</Text>
          <Text style={text}>
            We'd love to see it again once it's updated, feel free to submit a new version whenever you're ready.
          </Text>
          <Button href={link} style={button}>Submit a new version</Button>
          <Text style={{ ...text, marginTop: 24 }}>
            If anything here is unclear, just reply to this email, we're happy to help.
          </Text>
          <Text style={text}>Best,<br />The Ignia team</Text>
        </Container>
      </Body>
    </Html>
  )
}

export const template = {
  component: Email,
  subject: (data: Props) => `About your work "${data?.title ?? ''}"`,
  displayName: 'Artwork rejected (with reason)',
  previewData: {
    name: 'Maudie',
    title: 'Being',
    reason:
      'The cover photo shows four overlapping views of the sculpture side by side instead of a single clean shot. Could you upload one clear photo as the main image, and keep the other angles as additional photos?',
    link: 'https://igniainstitution.com/publicar',
  },
} satisfies TemplateEntry

const main: React.CSSProperties = {
  backgroundColor: '#ffffff',
  fontFamily: "'Hanken Grotesk', Arial, sans-serif",
  color: '#121212',
}
const container: React.CSSProperties = { padding: '48px 40px', maxWidth: '560px' }
const logo: React.CSSProperties = { display: 'block', margin: '0 0 32px' }
const h1: React.CSSProperties = {
  fontFamily: "'Albert Sans', Georgia, serif",
  fontWeight: 600,
  fontSize: '24px',
  lineHeight: 1.2,
  color: '#121212',
  margin: '0 0 24px',
}
const text: React.CSSProperties = {
  fontSize: '16px',
  lineHeight: 1.6,
  color: '#121212',
  margin: '0 0 16px',
  fontWeight: 400,
}
const quote: React.CSSProperties = {
  ...text,
  padding: '16px 20px',
  background: '#F7F7F5',
  borderLeft: '2px solid #121212',
  whiteSpace: 'pre-wrap',
}
const button: React.CSSProperties = {
  backgroundColor: '#121212',
  color: '#ffffff',
  fontSize: '13px',
  fontWeight: 500,
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  textDecoration: 'none',
  padding: '16px 28px',
  display: 'inline-block',
}
