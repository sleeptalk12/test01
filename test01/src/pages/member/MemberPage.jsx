import { useNavigate } from 'react-router-dom'
import { Badge, Button, Container, Stack } from '../../components/ui/index.js'

export default function MemberPage() {
  const navigate = useNavigate()

  return (
    <main className="flex-1 px-6 pb-20 pt-[120px]">
      <Container className="max-w-2xl">
        <Badge variant="accent" className="mb-4">
          소모임
        </Badge>
        <h1 className="[font-family:var(--font-display)] text-3xl font-normal text-[var(--color-primary)] md:text-4xl">
          관심사로 모인 모임을 찾아보세요
        </h1>
        <p className="mt-4 text-[var(--color-text-muted)]">
          이 페이지는 라우팅 예시입니다. 여기에 모임 목록·필터·검색 API를 연결하면 됩니다.
        </p>
        <Stack horizontal className="mt-8 gap-3">
          <Button type="button" variant="outline" onClick={() => navigate('/')}>
            홈
          </Button>
          <Button type="button" onClick={() => navigate('/tour')}>
            루틴 둘러보기
          </Button>
        </Stack>
      </Container>
    </main>
  )
}
