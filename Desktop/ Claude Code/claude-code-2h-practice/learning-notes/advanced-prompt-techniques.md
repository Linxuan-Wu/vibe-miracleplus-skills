# 高级Prompt范式学习

## L1. 我要Z：基础目标表达
"我要一个Todo应用"
- 适用场景：简单明确的需求
- 效果：直接但可能不够精确

## L2. 现在是Y，我要Z：上下文感知
"当前没有任务管理工具（现状Y），我要一个Todo应用来管理日常任务（目标Z）"
- 适用场景：需要基于当前状态改进
- 效果：更好的上下文理解

## L3. 我做了X，现在是Y，我要Z：经验共享
"我尝试了简单的HTML列表（做了X），但缺乏交互功能（现状Y），我要一个React Todo应用（目标Z）"
- 适用场景：复杂问题的迭代解决
- 效果：避免重复错误

## L4. 请基于W，实现Z：精确路径指导
"请基于@./config/coding-standards.md的TypeScript规范，实现一个Todo应用"
- 适用场景：复杂系统的精确修改
- 效果：最高质量的输出

## 深度思考指令集
- `think` - 基础思考
- `think hard` - 深度分析
- `think harder` - 复杂问题解决
- `ultrathink` - 架构级设计

## 实际应用示例
在我们的Todo项目中，我们使用L4级别Prompt：
"请基于@./config/coding-standards.md规范，think hard设计一个具有状态管理、类型安全、本地存储的React Todo应用"