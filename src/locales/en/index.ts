// en 这门语言的 barrel:把它的所有 namespace 收在一处。
// 加一个 namespace,只改这一个文件(import 一行 + 加进导出对象)。
import common from './common.json';
import welcome from './welcome.json';

export default {
  common, // 📕 common 字典
  welcome, // 📗 welcome 字典
};
