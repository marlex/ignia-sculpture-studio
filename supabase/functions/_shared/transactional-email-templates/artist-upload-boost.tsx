/// <reference types="npm:@types/react@18.3.1" />
import * as React from 'npm:react@18.3.1'
import { Body, Button, Container, Head, Heading, Html, Img, Link, Preview, Text } from 'npm:@react-email/components@0.0.22'

const LOGO_URL = 'https://igniainstitution.com/ignia-logo-email.png'
const DASHBOARD_URL = 'https://igniainstitution.com/dashboard'
import type { TemplateEntry } from './registry.ts'

interface Props {
  name?: string
  profileUrl?: string
}

// Always sent in English, regardless of the artist's saved language, per
// explicit instruction — this is a one-off campaign, not a per-user flow.
const Email = ({ name = '', profileUrl }: Props) => {
  const greetingName = name || 'there'
  return (
    <Html lang="en" dir="ltr">
      <Head />
      <Preview>A few quick ways to make your Ignia profile shine</Preview>
      <Body style={main}>
        <Container style={container}>
          <Img src={LOGO_URL} alt="Ignia Institution" width="120" height="34" style={logo} />
          <Heading style={h1}>Make your profile shine</Heading>
          <Text style={text}>Hi {greetingName}, a quick update from Ignia.</Text>
          <Text style={text}>
            You can now add a profile photo, it shows next to your work in the sculptors directory and on your
            public profile.
          </Text>
          <Text style={text}>While you're there, two more quick wins:</Text>
          <table cellPadding={0} cellSpacing={0} style={{ marginBottom: 8 }}>
            <tbody>
              <tr>
                <td style={bulletCell}>•</td>
                <td style={bulletText}>
                  Add a few more photos of each piece, more angles make the technical sheet richer and help
                  collectors trust what they're buying.
                </td>
              </tr>
              <tr>
                <td style={bulletCell}>•</td>
                <td style={bulletText}>
                  Upload a video of your sculpture and we'll turn it into a 3D model collectors can rotate and
                  explore from every angle, still free and unlimited for founding artists.
                </td>
              </tr>
            </tbody>
          </table>
          <Text style={{ ...text, marginTop: 16 }}>
            None of this takes long, and it makes a real difference in how your work comes across.
          </Text>
          <Button href={DASHBOARD_URL} style={button}>Go to my dashboard</Button>
          {profileUrl && (
            <Text style={{ ...text, marginTop: 16 }}>
              <Link href={profileUrl} style={link}>View my public profile on Ignia →</Link>
            </Text>
          )}
          <Text style={{ ...text, marginTop: 24 }}>
            Questions? Just reply to this email, we're happy to help.
          </Text>
          <Text style={text}>Best,<br />The Ignia team</Text>
        </Container>
      </Body>
    </Html>
  )
}

export const template = {
  component: Email,
  subject: () => 'A few quick ways to make your Ignia profile shine',
  displayName: 'Artist upload boost (campaign)',
  previewData: { name: 'Ada', profileUrl: 'https://igniainstitution.com/perfil/escultor/ada-la-cadena' },
  broadcastSafe: true,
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
const link: React.CSSProperties = { color: '#121212', textDecoration: 'underline', fontSize: '15px' }
const bulletCell: React.CSSProperties = { width: 20, verticalAlign: 'top', fontSize: '15px', color: '#121212', paddingBottom: 10 }
const bulletText: React.CSSProperties = { fontSize: '15px', lineHeight: 1.5, color: '#121212', paddingBottom: 10 }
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
