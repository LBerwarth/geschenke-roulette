import { t } from '../i18n'
import qrcode from 'qrcode-generator'

export function QrCode({ value, className }: { value: string; className?: string }) {
  const qr = qrcode(0, 'M')
  qr.addData(value)
  qr.make()
  const size = qr.getModuleCount()
  let path = ''
  for (let row = 0; row < size; row++)
    for (let col = 0; col < size; col++) if (qr.isDark(row, col)) path += `M${col} ${row}h1v1h-1z`

  return (
    <svg viewBox={`-2 -2 ${size + 4} ${size + 4}`} role="img" aria-label={t('QR-Code für das Handy', 'QR code for the phone', 'Code QR pour le téléphone', 'Código QR para el móvil')} className={className}>
      <rect x={-2} y={-2} width={size + 4} height={size + 4} fill="#fff" />
      <path d={path} fill="#10291C" />
    </svg>
  )
}
