import { getLang, LANGS, setLang, type Lang } from '../i18n'

export function Sprache({ onChange }: { onChange: () => void }) {
  return (
    <select
      aria-label="Sprache / Language / Langue / Idioma"
      value={getLang()}
      onChange={(e) => {
        setLang(e.target.value as Lang)
        onChange()
      }}
      className="min-h-11 cursor-pointer rounded-full border-2 border-line bg-bg px-4 text-[15px] font-semibold tracking-normal text-text normal-case"
    >
      {Object.entries(LANGS).map(([code, name]) => (
        <option key={code} value={code} lang={code}>
          {name}
        </option>
      ))}
    </select>
  )
}
