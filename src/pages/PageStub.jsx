import { useI18n } from '../i18n/LanguageContext.jsx'
import './Pages.css'

export default function PageStub({ titleKey }) {
  const { t } = useI18n()
  return (
    <section className="page-stub">
      <h1>{t(titleKey)}</h1>
      <p>{t('page.soon')}</p>
    </section>
  )
}
