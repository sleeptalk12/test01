import { useState } from 'react'
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CardTitle,
  Checkbox,
  Container,
  Divider,
  Drawer,
  Footer,
  FooterCol,
  FooterGrid,
  Grid,
  Icon,
  Input,
  Label,
  List,
  ListItem,
  Modal,
  NavBrand,
  NavLink,
  Navbar,
  NavLinks,
  Pagination,
  Popover,
  Radio,
  Select,
  Sidebar,
  SidebarLink,
  SidebarSection,
  Skeleton,
  Stack,
  Switch,
  Table,
  TBody,
  Td,
  Th,
  THead,
  Tr,
  Tabs,
  Textarea,
  Toast,
  Tooltip,
} from '../components/ui/index.js'

export function StyleGuide({ onBackHome }) {
  const [modalOpen, setModalOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [page, setPage] = useState(2)
  const [sw, setSw] = useState(true)
  const [toastVisible, setToastVisible] = useState(true)

  return (
    <div className="min-h-svh bg-[var(--color-surface)] pb-24 pt-[72px]">
      <Navbar className="border-b border-[var(--color-border)] bg-white/95">
        <Container className="flex w-full max-w-none items-center px-0">
          <button
            type="button"
            onClick={onBackHome}
            className="[font-family:var(--font-display)] text-lg text-[var(--color-primary)] transition-opacity hover:opacity-70"
          >
            ← Main
          </button>
          <NavBrand className="ml-6 max-sm:hidden">Style guide</NavBrand>
          <NavLinks className="max-md:hidden">
            <NavLink href="#forms">폼</NavLink>
            <NavLink href="#feedback">피드백</NavLink>
            <NavLink href="#nav">네비게이션</NavLink>
          </NavLinks>
        </Container>
      </Navbar>

      <Container className="py-12">
        <header className="mb-16 max-w-2xl">
          <Badge variant="accent" className="mb-4">
            루프 · UI 토큰
          </Badge>
          <h1 className="[font-family:var(--font-display)] text-4xl font-normal tracking-[-0.02em] text-[var(--color-primary)] md:text-5xl">
            관심 소모임 / 루틴 앱 UI 키트
          </h1>
          <p className="mt-4 text-[var(--color-text-muted)]">
            관심사 기반 소모임과 루틴 형성 앱(루프)에 맞춘 컴포넌트 모음입니다. 색상·타이포·간격
            토큰을 그대로 쓰거나 서비스에 맞게 확장하세요.
          </p>
        </header>

        <div className="flex flex-col gap-16 lg:flex-row">
          <aside className="hidden shrink-0 lg:block lg:w-56">
            <div className="sticky top-28">
              <Sidebar>
                <SidebarSection title="목차">
                  <SidebarLink href="#buttons">버튼 & 배지</SidebarLink>
                  <SidebarLink href="#forms">폼</SidebarLink>
                  <SidebarLink href="#data">데이터</SidebarLink>
                  <SidebarLink href="#overlay">오버레이</SidebarLink>
                  <SidebarLink href="#feedback">피드백</SidebarLink>
                  <SidebarLink href="#nav">네비게이션</SidebarLink>
                  <SidebarLink href="#layout">레이아웃</SidebarLink>
                </SidebarSection>
              </Sidebar>
            </div>
          </aside>

          <div className="min-w-0 flex-1 space-y-20">
            <section id="buttons">
              <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                Button & Badge
              </h2>
              <Stack horizontal className="flex-wrap">
                <Button>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="accent">Accent</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
              </Stack>
              <Stack horizontal className="mt-4 flex-wrap items-center">
                <Button size="sm">Small</Button>
                <Button size="lg">Large</Button>
                <Tooltip content="추가 정보">
                  <Button variant="outline" size="sm">
                    Tooltip
                  </Button>
                </Tooltip>
              </Stack>
              <Stack horizontal className="mt-6 flex-wrap">
                <Badge>Default</Badge>
                <Badge variant="accent">Accent</Badge>
                <Badge variant="outline">Outline</Badge>
                <Badge variant="muted">Muted</Badge>
              </Stack>
              <Stack horizontal className="mt-6 items-center gap-3">
                <Avatar name="김루프" />
                <Avatar name="이루틴" size="lg" />
                <Icon name="search" />
                <Icon name="mail" />
              </Stack>
            </section>

            <section id="forms">
              <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                Forms
              </h2>
              <div className="max-w-md space-y-4 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-card)]">
                <div>
                  <Label htmlFor="sg-email">이메일</Label>
                  <Input id="sg-email" className="mt-1.5" placeholder="you@example.com" />
                </div>
                <div>
                  <Label htmlFor="sg-msg">메시지</Label>
                  <Textarea id="sg-msg" className="mt-1.5" placeholder="참여하고 싶은 소모임이나 루틴 목표를 적어주세요." />
                </div>
                <div>
                  <Label htmlFor="sg-type">유형</Label>
                  <Select id="sg-type" className="mt-1.5" defaultValue="a">
                    <option value="a">운동 · 건강</option>
                    <option value="b">독서 · 성장</option>
                  </Select>
                </div>
                <Stack horizontal className="items-center gap-3">
                  <Checkbox id="c1" defaultChecked />
                  <Label htmlFor="c1" className="!inline font-normal">
                    NDA 체결
                  </Label>
                </Stack>
                <Stack horizontal className="items-center gap-4">
                  <Stack horizontal className="items-center gap-2">
                    <Radio id="r1" name="rg" defaultChecked />
                    <Label htmlFor="r1" className="!inline font-normal">
                      국내
                    </Label>
                  </Stack>
                  <Stack horizontal className="items-center gap-2">
                    <Radio id="r2" name="rg" />
                    <Label htmlFor="r2" className="!inline font-normal">
                      해외
                    </Label>
                  </Stack>
                </Stack>
                <Stack horizontal className="items-center gap-3">
                  <Switch checked={sw} onChange={setSw} id="sw1" />
                  <Label htmlFor="sw1" className="!inline font-normal">
                    알림 받기
                  </Label>
                </Stack>
              </div>
            </section>

            <section id="data">
              <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                List & Table & Pagination
              </h2>
              <Grid cols={2} gap="md" className="mb-8">
                <Card padding className="bg-white">
                  <CardTitle className="text-lg">리스트</CardTitle>
                  <List className="mt-4">
                    <ListItem bullet>리서치 요약</ListItem>
                    <ListItem bullet>와이어 시나리오</ListItem>
                    <ListItem bullet>UI 키트 전달</ListItem>
                  </List>
                </Card>
                <Card padding className="bg-white">
                  <CardTitle className="text-lg">순서 리스트</CardTitle>
                  <List ordered className="mt-4">
                    <ListItem>킥오프</ListItem>
                    <ListItem>디자인 QA</ListItem>
                    <ListItem>런치</ListItem>
                  </List>
                </Card>
              </Grid>
              <Table className="mb-6">
                <THead>
                  <Tr>
                    <Th>모임</Th>
                    <Th>역할</Th>
                    <Th>상태</Th>
                  </Tr>
                </THead>
                <TBody>
                  <Tr>
                    <Td>새벽 러닝 크루</Td>
                    <Td>멤버</Td>
                    <Td>
                      <Badge variant="accent">진행</Badge>
                    </Td>
                  </Tr>
                  <Tr>
                    <Td>주말 독서 산책</Td>
                    <Td>리더</Td>
                    <Td>
                      <Badge variant="outline">완료</Badge>
                    </Td>
                  </Tr>
                </TBody>
              </Table>
              <Pagination page={page} totalPages={8} onPageChange={setPage} />
              <div className="mt-8">
                <Tabs
                  tabs={[
                    { id: '1', label: '토큰', content: '색상·타이포·간격 변수로 일관성을 유지합니다.' },
                    { id: '2', label: '컴포넌트', content: '버튼·폼·피드백 패턴을 조합해 화면을 구성합니다.' },
                    { id: '3', label: '접근성', content: '포커스 링·대비·키보드 동선을 기본으로 둡니다.' },
                  ]}
                  defaultId="1"
                />
              </div>
              <div className="mt-8 max-w-lg">
                <Accordion
                  items={[
                    { id: 'a1', title: '루틴이 끊기면 어떻게 되나요?', content: '스트릭은 리셋되지만 기록은 남습니다. 다음 주기 목표를 가볍게 다시 잡을 수 있어요.' },
                    { id: 'a2', title: '소모임은 유료인가요?', content: '모임마다 다릅니다. 리더가 비용·참여 방식을 설정하고, 앱에서 투명하게 안내해요.' },
                  ]}
                />
              </div>
            </section>

            <section id="overlay">
              <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                Modal · Drawer · Popover
              </h2>
              <Stack horizontal className="flex-wrap">
                <Button type="button" onClick={() => setModalOpen(true)}>
                  모달
                </Button>
                <Button type="button" variant="secondary" onClick={() => setDrawerOpen(true)}>
                  드로어
                </Button>
                <Popover
                  trigger={<Button variant="outline">Popover</Button>}
                >
                  <p className="text-[var(--color-text-muted)]">짧은 설명이나 액션을 넣을 수 있습니다.</p>
                  <Button size="sm" className="mt-3 w-full">
                    확인
                  </Button>
                </Popover>
              </Stack>
              <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="모임 참여 안내">
                <p className="text-[var(--color-text-muted)]">
                  모달 본문입니다. ESC나 배경 클릭으로 닫을 수 있게 확장할 수 있습니다.
                </p>
                <Stack horizontal className="mt-6">
                  <Button onClick={() => setModalOpen(false)}>닫기</Button>
                </Stack>
              </Modal>
              <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="메뉴">
                <p className="text-[var(--color-text-muted)]">사이드 패널 콘텐츠 영역입니다.</p>
              </Drawer>
            </section>

            <section id="feedback">
              <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                Toast & Alert
              </h2>
              <Stack className="max-w-md">
                {toastVisible && (
                  <Toast onClose={() => setToastVisible(false)}>
                    저장되었습니다. 가이드 문서가 업데이트되었어요.
                  </Toast>
                )}
                <Alert title="안내">기본 알림 스타일입니다.</Alert>
                <Alert variant="success" title="성공">
                  배포 파이프라인이 통과했습니다.
                </Alert>
                <Alert variant="warning" title="주의">
                  캐시가 곧 만료됩니다.
                </Alert>
                <Alert variant="error" title="오류" onClose={() => {}}>
                  요청을 처리하지 못했습니다.
                </Alert>
              </Stack>
            </section>

            <section id="nav">
              <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                Breadcrumb
              </h2>
              <Breadcrumb
                items={[
                  { label: '홈', href: '#' },
                  { label: '가이드', href: '#' },
                  { label: '컴포넌트' },
                ]}
                className="mb-10"
              />
              <Divider label="Footer preview" className="mb-10" />
              <Footer className="rounded-[var(--radius-lg)]">
                <FooterGrid>
                  <FooterCol title="샘플">
                    <span>관심으로 잇는 소모임과 루틴.</span>
                  </FooterCol>
                  <FooterCol title="링크">
                    <span>Work</span>
                    <span>About</span>
                  </FooterCol>
                </FooterGrid>
              </Footer>
            </section>

            <section id="layout">
              <h2 className="mb-6 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                Grid · Stack · Divider · Skeleton
              </h2>
              <Grid cols={4} gap="sm" className="mb-8">
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
                <Skeleton className="h-24" />
              </Grid>
              <Stack horizontal className="items-center">
                <span className="text-sm">왼쪽</span>
                <Divider vertical className="mx-3 h-8" />
                <span className="text-sm">오른쪽</span>
              </Stack>
            </section>

            <section>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                색상 스와치
              </h2>
              <div className="flex flex-wrap gap-3">
                {[
                  ['Primary', 'var(--color-primary)'],
                  ['Secondary', 'var(--color-secondary)'],
                  ['Accent', 'var(--color-accent)'],
                  ['Border', 'var(--color-border)'],
                ].map(([label, v]) => (
                  <div key={label} className="flex items-center gap-2 text-xs">
                    <span className="size-10 rounded-[var(--radius-md)] border border-[var(--color-border)] shadow-[var(--shadow-subtle)]" style={{ background: v }} />
                    <span className="text-[var(--color-text-muted)]">{label}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </Container>
    </div>
  )
}
