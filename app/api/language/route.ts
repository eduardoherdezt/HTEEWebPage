const spanishSpeakingCountries = new Set([
  'AR', 'BO', 'CL', 'CO', 'CR', 'CU', 'DO', 'EC', 'ES', 'GQ', 'GT',
  'HN', 'MX', 'NI', 'PA', 'PE', 'PR', 'PY', 'SV', 'UY', 'VE',
])

export async function GET(request: Request) {
  const country = request.headers.get('x-vercel-ip-country')?.trim().toUpperCase()
  const language = country && /^[A-Z]{2}$/.test(country)
    ? spanishSpeakingCountries.has(country) ? 'es' : 'en'
    : null

  return Response.json({ language }, {
    headers: { 'Cache-Control': 'private, no-store', Vary: 'X-Vercel-IP-Country' },
  })
}
