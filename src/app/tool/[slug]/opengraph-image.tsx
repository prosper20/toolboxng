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
 * description, and category label rendered in the ToolboxNG brand palette
 * (off-white surface, deep navy ink, emerald accent).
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
          backgroundColor: '#fbfbfd',
          color: '#0f172a',
          padding: '72px',
          fontFamily: 'system-ui, -apple-system, "SF Pro Text", Helvetica, Arial, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignSelf: 'flex-start',
            alignItems: 'center',
            gap: 10,
            fontSize: 22,
            fontWeight: 500,
            color: '#16a34a',
            backgroundColor: 'rgba(34, 197, 94, 0.1)',
            padding: '10px 18px',
            borderRadius: 999,
          }}
        >
          <span>{category.icon}</span>
          <span>{category.label}</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              fontSize: 80,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              color: '#0f172a',
            }}
          >
            {tool.title}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 30,
              color: '#475569',
              lineHeight: 1.4,
              maxWidth: 960,
            }}
          >
            {tool.description}
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 22,
            color: '#64748b',
            paddingTop: 28,
            borderTop: '1px solid rgba(15, 23, 42, 0.08)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                backgroundColor: '#22c55e',
              }}
            />
            <span style={{ fontWeight: 600, color: '#0f172a' }}>{SITE.name}</span>
          </div>
          <span>{SITE.domain}</span>
        </div>
      </div>
    ),
    size,
  );
}
