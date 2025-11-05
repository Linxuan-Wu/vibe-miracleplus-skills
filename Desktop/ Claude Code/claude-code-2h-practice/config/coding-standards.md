# 编程标准配置

## TypeScript 规范
- 启用严格模式
- 必须提供类型注解
- 避免使用 any 类型
- 优先使用接口而非类型别名

## React 组件规范
- 使用函数式组件
- Props 接口必须命名为 ComponentNameProps
- 使用 hooks 进行状态管理
- 组件文件使用 PascalCase 命名

## 测试规范
- 每个组件必须有对应的测试文件
- 测试覆盖率不低于80%
- 使用 describe/it 结构组织测试
- Mock 外部依赖