import { ImageResponse } from 'next/og';
import { CATEGORIES } from '@/utils/tools/categories';
import { ALL_TOOLS, TOOLS } from '@/utils/tools/registry';
import { SITE } from '@/utils/site';

export const alt = 'Tool preview';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return ALL_TOOLS.map((tool) => ({ slug: tool.slug }));
}

/**
 * Dynamic Open Graph image per tool — a 1200x630 card with the tool title,
 * description, and category label rendered as a clean black-on-white card.
 */
export default async function OgImage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const tool = TOOLS[slug];
  if (!tool) {
    return new ImageResponse(<div>Not found</div>, size);
  }
  const category = CATEGORIES[tool.category];

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          backgroundColor: '#ffffff',
          color: '#171717',
          padding: '64px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 28, color: '#525252' }}>
          {category.icon} {category.label}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.1 }}>{tool.title}</div>
          <div style={{ marginTop: 24, fontSize: 32, color: '#404040', lineHeight: 1.3 }}>
            {tool.description}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 28,
            color: '#525252',
            borderTop: '2px solid #171717',
            paddingTop: 24,
          }}
        >
          <span style={{ fontWeight: 700, color: '#171717' }}>{SITE.name}</span>
          <span>{SITE.domain}</span>
        </div>
      </div>
    ),
    size,
  );
}
