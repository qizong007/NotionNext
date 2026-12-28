import { mapImgUrl } from '@/lib/db/notion/mapImage'

jest.mock('@/blog.config', () => ({ NOTION_HOST: 'https://www.notion.so' }))
jest.mock('@/lib/config', () => ({ siteConfig: () => 1080 }))

describe('Notion image URLs', () => {
  const signed = 'https://file.notion.com/f/f/example?expirationTimestamp=1&signature=old'
  const image = source => ({
    type: 'image',
    id: 'block-id',
    properties: { source: [[source]] }
  })

  it.each([
    'attachment:file-id:图片 1.png',
    'https://prod-files-secure.s3.us-west-2.amazonaws.com/space/file.jpg',
    'https://secure.notion-static.com/file/animation.gif'
  ])('uses the stable image endpoint for %s', source => {
    const url = new URL(mapImgUrl(signed, image(source)))
    expect(url.origin).toBe('https://www.notion.so')
    expect(decodeURIComponent(url.pathname)).toBe('/image/' + source)
    expect(url.searchParams.get('id')).toBe('block-id')
    expect(url.searchParams.get('table')).toBe('block')
    expect(url.searchParams.has('signature')).toBe(false)
  })

  it('keeps blog OSS images and missing source fallbacks intact', () => {
    const external = 'https://qizong007-obsidian.oss-cn-hangzhou.aliyuncs.com/cover.jpg'
    expect(mapImgUrl(external, image(external))).toBe(external + '?t=block-id')
    expect(mapImgUrl(signed, image(null))).toContain(signed)
  })
})
