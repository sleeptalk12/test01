import { useNavigate } from 'react-router-dom'
import { Button, Container } from '../components/ui/index.js'

export default function NotFoundPage() {
  const navigate = useNavigate()

  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-24 pt-[120px]">
      <Container narrow className="text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
          404
        </p>
        <h1 className="mt-2 [font-family:var(--font-display)] text-3xl text-[var(--color-primary)] md:text-4xl">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="mt-4 text-sm text-[var(--color-text-muted)]">
          주소가 바뀌었거나 잘못 입력되었을 수 있어요.
        </p>
        <Button type="button" className="mt-8" onClick={() => navigate('/')}>
          홈으로
        </Button>
      </Container>
    </main>
  )
}
