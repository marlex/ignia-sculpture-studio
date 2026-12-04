import type { ComponentType } from 'npm:react@18.3.1'
import { template as applicationReceived } from './application-received.tsx'
import { template as applicationWaitlist } from './application-waitlist.tsx'
import { template as applicationRejected } from './application-rejected.tsx'
import { template as foundingArtistWelcome } from './founding-artist-welcome.tsx'
import { template as adminNewArtistRegistration } from './admin-new-artist-registration.tsx'
import { template as artistUploadReminder } from './artist-upload-reminder.tsx'
import { template as artworkReceived } from './artwork-received.tsx'
import { template as adminNewArtwork } from './admin-new-artwork.tsx'
import { template as artistInvitation } from './artist-invitation.tsx'
import { template as artworkRejected } from './artwork-rejected.tsx'
import { template as artistUploadBoost } from './artist-upload-boost.tsx'
import { template as adminNewSupportMessage } from './admin-new-support-message.tsx'

export interface TemplateEntry {
  component: ComponentType<any>
  subject: string | ((data: any) => string)
  displayName?: string
  previewData?: Record<string, any>
  to?: string
  // Safe to blast to every artist at once: needs only a generic {name}
  // (no per-record data like an artwork title or a rejection reason),
  // and isn't tied to a specific one-off action like an approval.
  // Shown with a "send to all artists" action in the admin email library.
  broadcastSafe?: boolean
}

export const TEMPLATES: Record<string, TemplateEntry> = {
  'application-received': applicationReceived,
  'application-waitlist': applicationWaitlist,
  'application-rejected': applicationRejected,
  'founding-artist-welcome': foundingArtistWelcome,
  'admin-new-artist-registration': adminNewArtistRegistration,
  'artist-upload-reminder': artistUploadReminder,
  'artwork-received': artworkReceived,
  'admin-new-artwork': adminNewArtwork,
  'artist-invitation': artistInvitation,
  'artwork-rejected': artworkRejected,
  'artist-upload-boost': artistUploadBoost,
  'admin-new-support-message': adminNewSupportMessage,
}
