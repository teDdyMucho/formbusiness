const WEBHOOK_URL = 'https://primary-production-6722.up.railway.app/webhook/c82000aa-f951-4b61-bbd2-5a137a56c7af'

async function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result) // data:mime;base64,...
    reader.onerror = reject
    reader.readAsDataURL(file)
  })
}

export async function submitFormData(formData) {
  const { businessInfo, socialMedia, projectPhotos, brandColors } = formData

  // Build attachments
  const attachments = {}

  if (businessInfo.logoFile) {
    attachments.logo = {
      fileName: businessInfo.logoFileName,
      data: await fileToBase64(businessInfo.logoFile),
    }
  }

  const photoAttachments = await Promise.all(
    projectPhotos.map(async (photo) => ({
      fileName: photo.name,
      size: photo.size,
      data: await fileToBase64(photo.file),
    }))
  )

  if (photoAttachments.length > 0) {
    attachments.projectPhotos = photoAttachments
  }

  // Build platforms object — only selected ones with URLs
  const platformsPayload = {}
  Object.entries(socialMedia.platforms).forEach(([key, val]) => {
    if (val.selected) {
      platformsPayload[key] = val.url || ''
    }
  })

  const payload = {
    businessInfo: {
      name: businessInfo.name,
      email: businessInfo.email,
      phone: businessInfo.phone,
      address: businessInfo.address,
      website: businessInfo.website,
      logoFileName: businessInfo.logoFileName || '',
    },
    socialMedia: {
      platforms: platformsPayload,
      yelp: {
        hasListing: socialMedia.yelp.hasListing ?? false,
        url: socialMedia.yelp.url || '',
      },
      googleMaps: {
        hasListing: socialMedia.googleMaps.hasListing ?? false,
        url: socialMedia.googleMaps.url || '',
      },
    },
    projectPhotos: projectPhotos.map(p => p.name),
    brandColors: {
      primary: brandColors.primary,
      secondary: brandColors.secondary,
      accent: brandColors.accent,
    },
    submittedAt: new Date().toISOString(),
    attachments,
  }

  const response = await fetch(WEBHOOK_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`Submission failed with status ${response.status}`)
  }

  return response
}
