import { useEffect } from 'react';
import { useApp } from 'ink';

import { config } from '@/config';
import { WelcomeView } from '@/modules/welcome/welcome.view';

/**
 * 根组件 ≈ Vue 的 App.vue。
 *
 * 现在只有一个"页面"(WelcomeView)。Ink 没有路由,以后要切页就用
 * 一个 view 状态条件渲染,例如:
 *
 *   const [view, setView] = useState<'welcome' | 'main'>('welcome');
 *   if (view === 'welcome') return <WelcomeView onDone={() => setView('main')} />;
 *   return <Main />;
 */
export function App() {
  const { exit } = useApp();

  useEffect(() => {
    // 欢迎页停留 1.5s 后退出进程。
    // 以后这里会从 exit() 改成 setView('main') —— 也就是"切到主界面"。
    const timer = setTimeout(() => exit(), config.welcomeDurationMs);
    return () => clearTimeout(timer); // 卸载时清掉定时器(≈ Vue onUnmounted)
  }, [exit]);

  return <WelcomeView />;
}
