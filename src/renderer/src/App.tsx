import { ArrowRight, Bolt, Layers, Zap } from 'lucide-react'
import electronLogo from '@/assets/electron.svg'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import Versions from '@/components/Versions'

const features = [
  {
    icon: Zap,
    title: 'Vite 驱动',
    description: '极速 HMR 与优化的生产构建，开发体验流畅。',
  },
  {
    icon: Layers,
    title: 'React 19',
    description: '现代 React 组件模型，TypeScript 全栈类型安全。',
  },
  {
    icon: Bolt,
    title: 'Electron 42',
    description: '跨平台桌面应用，主进程与渲染进程清晰分离。',
  },
] as const

function App(): React.JSX.Element {
  return (
    <div className="flex min-h-svh flex-col bg-background">
      <header className="border-b">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6">
          <div className="flex items-center gap-2.5">
            <img src={electronLogo} alt="Electron" className="size-7" />
            <span className="text-sm font-medium">my-electron-template</span>
          </div>
          <Badge variant="secondary">v1.0.0</Badge>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-10 px-6 py-12">
        <section className="flex flex-col items-center gap-5 text-center">
          <img src={electronLogo} alt="Electron" className="size-16" />
          <div className="flex flex-col gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              Electron + React 模板
            </h1>
            <p className="max-w-md text-sm text-muted-foreground">
              基于 electron-vite、React 19 与 shadcn/ui 构建的桌面应用起点。
              开箱即用，专注业务开发。
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button>
              开始开发
              <ArrowRight data-icon="inline-end" />
            </Button>
            <Button variant="outline">查看文档</Button>
          </div>
        </section>

        <Separator />

        <section className="grid gap-4 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <Card key={title} size="sm">
              <CardHeader>
                <div className="mb-1 flex size-8 items-center justify-center rounded-lg bg-muted">
                  <Icon className="size-4 text-foreground" />
                </div>
                <CardTitle>{title}</CardTitle>
                <CardDescription>{description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </section>

        <Card size="sm">
          <CardHeader>
            <CardTitle>运行环境</CardTitle>
            <CardDescription>当前进程的运行时版本信息</CardDescription>
          </CardHeader>
          <CardContent>
            <Versions />
          </CardContent>
        </Card>
      </main>

      <footer className="border-t py-4 text-center text-xs text-muted-foreground">
        Built with electron-vite &amp; shadcn/ui
      </footer>
    </div>
  )
}

export default App
