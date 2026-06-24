import { Box, Text } from 'ink';
import { useTranslation } from 'react-i18next';

import { config } from '@/config';
import { LOGO } from './logo';

/**
 * 开机欢迎页(页面级组件)。
 *
 * Ink 没有 CSS,布局靠 <Box> 的 flex props:
 *   flexDirection="column" 纵向排列;alignItems="center" 整体居中。
 */
export function WelcomeView() {
  const { t } = useTranslation();

  return (
    <Box flexDirection="column" alignItems="center" paddingY={1}>
      {/* logo:整段 ASCII 用单色 cyan;<Text> 里的换行会原样渲染 */}
      <Text color={config.logoColor}>{LOGO}</Text>

      {/* 标语:dimColor = 暗灰。文案来自 welcome 命名空间 */}
      <Box marginTop={1}>
        <Text dimColor>{t('welcome:tagline')}</Text>
      </Box>

      {/* 版本号:来自 common 命名空间,{{version}} 在这里插值 */}
      <Text dimColor>{t('common:version', { version: config.version })}</Text>
    </Box>
  );
}
