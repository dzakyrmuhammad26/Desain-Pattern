import { RichText } from './FormattedText'

const CALLOUT_META = {
  perhatian: { label: 'PERHATIAN', className: 'dp-callout-warning' },
  'sering-tertukar': { label: 'SERING TERTUKAR', className: 'dp-callout-warning' },
  intinya: { label: 'INTINYA', className: 'dp-callout-intinya' },
  definisi: { label: 'DEFINISI', className: 'dp-callout-definisi' },
  info: { label: 'CATATAN', className: 'dp-callout-intinya' },
}

export default function CalloutBox({ type = 'intinya', title = '', text = '' }) {
  const meta = CALLOUT_META[type] || CALLOUT_META.info
  const heading = title || meta.label

  return (
    <div className={`dp-callout ${meta.className}`}>
      <div className="dp-callout-badge">{heading}</div>
      <div className="dp-callout-body">
        <RichText text={text} className="dp-callout-text" />
      </div>
    </div>
  )
}
