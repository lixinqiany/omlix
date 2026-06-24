// 全项目可调常量的中枢。组件/模块从这里导入,避免到处写"魔法值"。
import pkg from '../package.json';

export const config = {
  name: pkg.name, // "omlix"
  version: pkg.version, // 版本号,唯一来源是 package.json
  defaultLanguage: 'en', // 默认语言(以后可由 --lang / 环境变量覆盖)
  welcomeDurationMs: 1500, // 欢迎页停留时长(毫秒)
  logoColor: 'cyan', // logo 颜色
} as const;
