import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

import { config } from '@/config';

// CLI 打包成单文件,所以直接 import 翻译数据塞进 resources(同步加载),
// 不走 i18next 的 backend 插件,避免依赖网络/文件系统。
// 每门语言用一个 barrel(./en/index.ts)汇总自己的所有 namespace。
import en from './en';

i18next
  .use(initReactI18next) // 挂上 React 绑定,useTranslation 才能用
  .init({
    lng: config.defaultLanguage, // 当前语言(以后可由 --lang 或环境变量决定)
    fallbackLng: config.defaultLanguage, // 找不到 key 时回退的语言
    ns: ['common', 'welcome'], // 有哪些命名空间(= 哪几本"字典")
    defaultNS: 'common', // 不写命名空间前缀时,默认查这本
    resources: {
      en, // 这门语言的所有 namespace 都在 ./en/index.ts 里汇总
      // zh,  // 以后加中文:建 ./zh/ 文件夹 + 在这里加一行
    },
    interpolation: {
      escapeValue: false, // 终端不是 HTML,不需要 XSS 转义
    },
    react: {
      useSuspense: false, // 同步初始化,不需要 Suspense 包裹
    },
  });

export default i18next;
