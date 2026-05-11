import {
  Badge,
  Button,
  Card,
  CardDescription,
  CardTitle,
  Container,
  Divider,
  Footer,
  FooterCol,
  FooterGrid,
  Grid,
  Icon,
  NavBrand,
  NavLink,
  Navbar,
  Stack,
} from '../components/ui/index.js'

const featuredMoim = [
  {
    title: '새벽 러닝 크루',
    tag: '운동 · 건강',
    desc: '같은 페이스로 달리는 사람들과 주 3회 체크인. 날씨와 컨디션만 공유해도 루틴이 유지돼요.',
  },
  {
    title: '주말 독서 산책',
    tag: '독서 · 성장',
    desc: '한 챕터 읽고 한 문장만 남기는 가벼운 루틴. 온라인 모임과 오프라인 산책을 섞을 수 있어요.',
  },
  {
    title: '필름 스냅 모임',
    tag: '사진 · 취미',
    desc: '매주 한 롤·한 테마. 피드백은 짧게, 촬영은 꾸준히. 관심사가 비슷한 사람끼리 팀을 이뤄요.',
  },
]

export function MainDesign({ onOpenGuide }) {
  return (
    <div className="bg-white text-[var(--color-text)]">
      <Navbar>
        <Container className="flex w-full max-w-none items-center justify-between gap-4">
          <NavBrand>루프</NavBrand>
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 md:flex">
            <NavLink href="#moim" active>
              소모임
            </NavLink>
            <NavLink href="#routine">루틴</NavLink>
            <NavLink href="#start">시작하기</NavLink>
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenGuide}
              className="hidden text-[13px] text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-primary)] sm:block"
            >
              UI 가이드
            </button>
            <Button size="sm" variant="primary" className="max-sm:px-4">
              앱 받기
            </Button>
          </div>
        </Container>
      </Navbar>

      <main>
        <section className="relative overflow-hidden pt-[72px]">
          <div className="pointer-events-none absolute -right-24 top-32 size-[420px] rounded-full bg-[var(--color-accent)]/25 blur-3xl" />
          <div className="pointer-events-none absolute -left-32 top-[60%] size-[320px] rounded-full bg-[var(--color-secondary)] blur-2xl" />

          <Container className="relative py-20 md:py-28">
            <Stack gap="lg" className="max-w-3xl">
              <Badge variant="accent">관심사 기반 소모임 · 루틴 형성</Badge>
              <h1 className="[font-family:var(--font-display)] text-[clamp(2.5rem,6vw,4.5rem)] font-normal leading-[1.1] tracking-[-0.03em] text-[var(--color-primary)]">
                혼자 버티지 말고,
                <br />
                <span className="italic text-[var(--color-text-muted)]">같은 관심</span>으로 매일 이어지게.
              </h1>
              <p className="max-w-xl text-lg leading-relaxed text-[var(--color-text-muted)] md:text-xl">
                루프는 취향이 맞는 소모임을 찾고, 작은 약속을 루틴으로 굳히는 앱이에요. 알림은
                부담 없게, 인증은 가볍게—오래 이어질 수 있는 리듬을 만듭니다.
              </p>
              <Stack horizontal gap="md" className="pt-2">
                <Button>
                  소모임 둘러보기
                  <Icon name="arrowRight" className="ml-2" size={18} />
                </Button>
                <Button variant="ghost" className="border border-[var(--color-border)]">
                  루틴 만드는 법
                </Button>
              </Stack>
            </Stack>

            <div className="mt-16 grid gap-4 border-t border-[var(--color-border)] pt-10 sm:grid-cols-3">
              {[
                { k: '2.4k+', l: '진행 중인 소모임' },
                { k: '87%', l: '4주 루틴 유지율' },
                { k: '120+', l: '관심사 카테고리' },
              ].map((row) => (
                <div key={row.l} className="border-[var(--color-border)] sm:border-l sm:pl-8 sm:first:border-l-0 sm:first:pl-0">
                  <p className="[font-family:var(--font-display)] text-4xl text-[var(--color-primary)]">{row.k}</p>
                  <p className="mt-1 text-sm text-[var(--color-text-muted)]">{row.l}</p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        <Divider className="my-0" />

        <section id="moim" className="scroll-mt-[72px] bg-[var(--color-surface)] py-20 md:py-24">
          <Container>
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                  Interest groups
                </p>
                <h2 className="mt-2 [font-family:var(--font-display)] text-3xl font-normal tracking-[-0.02em] text-[var(--color-primary)] md:text-4xl">
                  관심사로 묶인 소모임을 골라 참여해요
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-relaxed text-[var(--color-text-muted)]">
                태그와 활동 강도를 보면 나에게 맞는 모임을 빠르게 고를 수 있어요. 오프라인·온라인
                혼합 일정도 한눈에 정리됩니다.
              </p>
            </div>

            <Grid cols={3} gap="lg">
              {featuredMoim.map((w, i) => (
                <Card
                  key={w.title}
                  className={`group flex flex-col transition-[transform,box-shadow] duration-500 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)] ${i === 1 ? 'md:mt-10' : ''}`}
                >
                  <div className="mb-6 flex items-center justify-between">
                    <Badge variant="outline">{w.tag}</Badge>
                    <span className="text-[11px] text-[var(--color-text-muted)]">0{i + 1}</span>
                  </div>
                  <CardTitle className="text-xl">{w.title}</CardTitle>
                  <CardDescription className="mt-3 flex-1">{w.desc}</CardDescription>
                  <button
                    type="button"
                    className="mt-8 inline-flex items-center gap-2 text-left text-sm font-medium text-[var(--color-primary)] opacity-80 transition-opacity group-hover:opacity-100"
                  >
                    모임 상세
                    <Icon name="arrowRight" size={16} />
                  </button>
                </Card>
              ))}
            </Grid>
          </Container>
        </section>

        <section id="routine" className="scroll-mt-[72px] py-20 md:py-24">
          <Container>
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-5">
                <h2 className="[font-family:var(--font-display)] text-3xl font-normal leading-snug tracking-[-0.02em] text-[var(--color-primary)] md:text-[2.5rem]">
                  루틴은
                  <br />
                  <span className="text-[var(--color-text-muted)]">의지가 아니라</span>
                  <br />
                  설계입니다.
                </h2>
              </div>
              <div className="space-y-8 text-sm leading-relaxed text-[var(--color-text-muted)] lg:col-span-6 lg:col-start-7">
                <p>
                  매일 같은 시간에 부담을 주기보다, 모임 약속·개인 목표·휴식을 한 주기 안에 배치해
                  드려요. 체크인은 사진 한 장, 이모지 한 개처럼 가볍게 시작할 수 있습니다.
                </p>
                <p>
                  스트릭에 집착하지 않아요. 놓친 날은 이유만 남기고 다음 라운드로 넘어가면 됩니다.
                  소모임 리더는 루틴 템플릿을 골라 멤버에게 공유할 수 있어요.
                </p>
                <Divider label="How it works" />
                <ol className="list-decimal space-y-3 pl-5 text-[var(--color-text)]">
                  <li>관심사 선택 — 태그와 지역으로 모임 탐색</li>
                  <li>가입 · 체험 — 1주 라이트 체험 후 정식 참여</li>
                  <li>루틴 설정 — 주간 목표와 알림 밀도 조절</li>
                  <li>유지 · 조정 — 주간 리포트로 리듬 다듬기</li>
                </ol>
              </div>
            </div>
          </Container>
        </section>

        <section id="start" className="scroll-mt-[72px] border-t border-[var(--color-border)] bg-[var(--color-secondary)] py-20">
          <Container narrow className="text-center">
            <Badge className="mb-6">Get started</Badge>
            <h2 className="[font-family:var(--font-display)] text-3xl font-normal text-[var(--color-primary)] md:text-4xl">
              오늘 첫 루틴 라운드를 열어볼까요?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[var(--color-text-muted)]">
              앱에서 관심사를 고르면 맞춤 소모임과 추천 루틴 패키지를 보여 드려요. 무료로 시작하고,
              필요할 때만 프리미엄 기능을 켜면 됩니다.
            </p>
            <Stack horizontal className="mt-10 justify-center max-sm:flex-col max-sm:items-stretch">
              <Button variant="primary">iOS / Android 받기</Button>
              <Button variant="outline">웹에서 둘러보기</Button>
            </Stack>
          </Container>
        </section>
      </main>

      <Footer>
        <Container>
          <FooterGrid>
            <FooterCol title="루프">
              <span>관심사 기반 소모임과 루틴 형성</span>
              <span>서울 · 원격 모임 모두 지원</span>
            </FooterCol>
            <FooterCol title="앱">
              <span>업데이트 노트</span>
              <span>고객센터</span>
            </FooterCol>
            <FooterCol title="탐색">
              <span>인기 관심사</span>
              <span>루틴 템플릿</span>
              <span>커뮤니티 가이드</span>
            </FooterCol>
            <FooterCol title="약관">
              <span>© {new Date().getFullYear()} Loop (demo)</span>
              <button
                type="button"
                onClick={onOpenGuide}
                className="text-left underline-offset-4 hover:underline"
              >
                UI 스타일 가이드
              </button>
            </FooterCol>
          </FooterGrid>
        </Container>
      </Footer>
    </div>
  )
}
