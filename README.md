# AI Video Workflow Kit

[English](README.en.md)

把口播文案与配音时间轴，转化为可执行的视觉编排、导演决策和制作交接。

这不是“让 AI 一次生成整条视频”的提示词合集，而是一套先想清楚、再制作、再验收的工作流：

```text
口播与时间轴
  → 视觉编排表
  → Director 审视与批准
  → Production 实现与验收
```

![Workflow demo](assets/demo/workflow-demo.gif)

上方演示只展示成片预览画面；完整流程仍以视觉编排、Director 批准和 Production 验收为准。

## 包含什么

| 内容 | 作用 |
| --- | --- |
| [视觉编排提示词（中文）](prompts/visual-storyboard-zh-CN.md) | 把口播转成逐镜头视觉编排表；不直接生成素材或视频。 |
| [Visual storyboard prompt (English)](prompts/visual-storyboard-en.md) | 同一提示词的英文版。 |
| [`visual-directing-explainer`](skills/visual-directing-explainer/) | 决定一个 Beat 应使用 REAL、EVIDENCE 还是 EXPLAIN，并输出 Review、Visual Pass 或 Production Handoff。 |
| [`explainer-video-production`](skills/explainer-video-production/) | 负责素材分类、版式、关键静帧、受限动效与验收。 |

## 快速开始

1. 下载或 clone 本仓库，并按下方命令安装需要的 Codex skills。
2. 将口播和真实配音/字幕时间轴交给视觉编排提示词，得到全片编排表。这份表是 Director 的草案输入，不是施工指令。
3. 用 `$visual-directing-explainer` 对整篇编排做 Visual Pass，或对已完成场景 Review；先批准视觉方向，不直接改代码。
4. 交给 `$explainer-video-production` 时，必须同时提供：已批准的 Production Handoff、对应 Beat/Scene 的准确时间范围（来自编排表或最终音频）、以及可用素材。Production 再负责素材分类、版式、动效和验收。

Director 决定“观众应该看到什么、为什么这样看”；Production 决定“怎样正确实现、怎样验证”。两者不互相替代。

## 安装 Codex Skills

将需要的 skill 文件夹复制到你的 Codex skills 目录。Windows PowerShell 示例：

```powershell
Copy-Item -Recurse -Force .\skills\visual-directing-explainer "$env:USERPROFILE\.codex\skills\"
Copy-Item -Recurse -Force .\skills\explainer-video-production "$env:USERPROFILE\.codex\skills\"
```

重启或刷新 Codex 后，可直接以 `$visual-directing-explainer` 或 `$explainer-video-production` 调用。

## 使用边界

- 不把真实素材、截图、UI、品牌内容或人物肖像当成可随意重绘的参考。
- 没有提供来源、数据、页面或素材时，标记为“需要补充”，不要编造。
- 不要把项目工程、私聊、音频、账号、客户资料或未获授权的素材上传到公开仓库。
- 每次公开提交前先检查 `git status`，确认没有将临时导出、截图或项目文件带入暂存区。
- 这套工作流不代替事实核验、版权清权、隐私合规或平台审核。

## 版本与贡献

当前为 `v0.1.0`。欢迎通过 Issue 分享可复用的工作流改进；请使用虚构案例或已获公开授权的材料，不要提交私人项目资产。

## 许可证

本项目采用 [CC BY 4.0](LICENSE)：允许分享、改造和商用，但须保留适当署名并标注改动。
