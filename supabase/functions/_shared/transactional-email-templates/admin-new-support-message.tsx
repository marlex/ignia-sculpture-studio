/// <reference types="npm:@types/react@18.3.1" />
import * as React from 'npm:react@18.3.1'
import { Body, Container, Head, Heading, Html, Img, Preview, Text } from 'npm:@react-email/components@0.0.22'

const LOGO_URL = 'https://igniainstitution.com/ignia-logo-email.png'
import type { TemplateEntry } from './registry.ts'

interface Props {
  artistName?: string
  artistEmail?: string
  message?: string
}

const Email = ({ artistName, artistEmail, message }: Props) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New support message from {artistName || 'an artist'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Img src={LOGO_URL} alt="Ignia Institution" width="120" height="34" style={logo} />
        <Heading style={h1}>New support message</Heading>
        <Text style={text}>From {artistName || 'an artist'} ({artistEmail || 'no email on file'}):</Text>
        <Text style={quote}>{message}</Text>
        <Text style={text}>Reply to this email to answer them directly.</Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: Email,
  subject: (data: Props) => `Support message from ${data.artistName || 'an artist'}`,
  displayName: 'Admin: new support message',
  to: 'magbolivar@gmail.com',
  previewData: { artistName: 'Ada', artistEmail: 'ada@example.com', message: 'I need help updating my shipping address.' },
} satisfies TemplateEntry

const main: React.CSSProperties = { backgroundColor: '#ffffff', fontFamily: "'Hanken Grotesk', Arial, sans-serif", color: '#121212' }
const container: React.CSSProperties = { padding: '48px 40px', maxWidth: '560px' }
const logo: React.CSSProperties = { display: 'block', margin: '0 0 32px' }
const h1: React.CSSProperties = { fontFamily: "'Albert Sans', Georgia, serif", fontWeight: 600, fontSize: '24px', lineHeight: 1.2, color: '#121212', margin: '0 0 24px' }
const text: React.CSSProperties = { fontSize: '16px', lineHeight: 1.6, color: '#121212', margin: '0 0 16px', fontWeight: 400 }
const quote: React.CSSProperties = { fontSize: '16px', lineHeight: 1.6, color: '#121212', margin: '0 0 24px', padding: '16px 20px', borderLeft: '2px solid #121212', backgroundColor: '#F7F6F2', whiteSpace: 'pre-wrap' as const }
