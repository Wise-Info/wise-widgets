# Web Components 状态注入与绑定：资料笔记

调研日期：2026-11-26。以下描述各项目的机制；设计建议是基于这些资料的推论。

## 现有方案

- **Web Components Community Group Context Protocol**：消费者发出可冒泡、可穿透 Shadow DOM 的 `context-request` 事件，最近能满足请求的祖先提供值并停止传播。请求可选择订阅后续提供值；连接时请求、断开时取消订阅。协议本身解决上下文传递，不是状态管理，可用来注入 store。它目前是社区候选协议，不是浏览器标准。 [协议](https://github.com/webcomponents-cg/community-protocols/blob/main/proposals/context.md)；[协议状态](https://github.com/webcomponents-cg/community-protocols)
- **Lit Context**：通过 context key、provider、consumer 传递跨组件数据，`subscribe` 默认关闭，开启后可收到 provider 值替换。其上下文订阅和 store 内部状态订阅是不同层次：提供稳定的 store 对象时，仍需要订阅该 store 才能响应其内部状态变化。[Lit Context](https://lit.dev/docs/data/context/)
- **Lit Reactive Controllers**：把订阅等行为封装成与 host 生命周期协作的对象；在连接时设置监听，在断开时清理，收到变化后请求 host 更新。[Reactive Controllers](https://lit.dev/docs/composition/controllers/)
- **FAST Element**：提供 `oneTime`、`oneWay` 和 `twoWay` 绑定 API；`twoWay` 接受变化事件配置。其表达式依赖追踪依赖可观察属性，并将变化调度到 DOM 更新队列；数组直接索引赋值不受其观察系统追踪。这些是模板绑定的例子，不能直接视为 store 绑定协议。[FAST API](https://fast.design/docs/3.x/api/fast-element/)；[twoWay](https://fast.design/docs/3.x/api/fast-element.twoway/)；[Reactivity](https://fast.design/docs/3.x/advanced/reactivity/)
- **Preact Signals**：提供 signal、computed 和 effect，并可通过 Context 向子树传递状态；这是可借鉴的细粒度响应式模型，不要求所有 store 实现自动具有相同协议。[Preact Signals](https://preactjs.com/guide/v11/signals/)

## 对设计的启发

1. 分离注入与绑定：provider 负责按 DOM 位置提供 store；绑定适配器负责读取、订阅、写入和触发组件更新。上下文提供者更换时应解绑旧 store 并重绑新 store。
2. 将一次读取、持续单向和双向写回定义为不同契约。一次读取何时发生以及重连是否重新读取必须明确。双向绑定需要指定组件属性、实际用户输入事件和写入方式，不应假定属性赋值自动触发原生事件。
3. 建议提供 selector 与相等性比较，并说明不可变更新或深层变更的通知要求；选择哪些通知触发渲染取决于 store 的能力，而非 context 协议。
4. 明确断开与重连、provider 缺失、初始值优先级、写入回环和转换失败的行为。对输入值尤其需要定义何时提交，以及 store 外部更新与正在编辑的值如何协调。
