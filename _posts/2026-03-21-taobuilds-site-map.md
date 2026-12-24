---
layout: post
title: "TaoBuilds 九站地图：把厂务节能、工程工具和小实验放在一起"
date: 2026-03-21 10:00:00
categories: [Projects]
tags: [TaoBuilds, 站点导览, 工程工具, 厂务节能]
description: "TaoBuilds 由主站和八个子站组成：中文厂务节能、英文厂务期刊、工程计算器、单位换算、物理实验室、AI 实验室、小游戏和亲子成长工具。这篇文章是一份完整的站点地图。"
author: Longhaier
translation: /en/2026/03/21/taobuilds-site-map/
---

# TaoBuilds 九站地图：把厂务节能、工程工具和小实验放在一起

这个博客最早只是放读书笔记和个人文章的地方。后来越做越多，厂务节能的文章、工程计算器、单位换算、能在浏览器里直接玩的小实验，慢慢长成了九个独立的站点。与其让它们散落在收藏夹里，不如在这里给出一份清晰的地图。

## 九个站点一览

| 站点 | 地址 | 类别 | 主要内容 |
|------|------|------|----------|
| TaoBuilds 主站 | [taobuilds.cc](https://taobuilds.cc/) | 博客 | 项目索引、文章与站点导航 |
| 厂务能源网 | [energy.taobuilds.cc](https://energy.taobuilds.cc/) | 工程案例 | 中文厂务节能文章：空调、空压、循环水、PCW |
| Smart Facility | [facility.taobuilds.cc](https://facility.taobuilds.cc/) | 工程期刊 | 英文厂务与工业节能文章 |
| ProEngineerCalc | [calc.taobuilds.cc](https://calc.taobuilds.cc/) | 工程计算 | 暖通、电气、流体、结构四类共 22 个工程计算器 |
| TaoBuilds Tools | [tools.taobuilds.cc](https://tools.taobuilds.cc/) | 实用工具 | 15 类工程单位换算，支持复制结果 |
| Physics Lab | [physics.taobuilds.cc](https://physics.taobuilds.cc/) | 互动实验 | 单摆周期与弹簧振子实验 |
| AI Lab | [lab.taobuilds.cc](https://lab.taobuilds.cc/) | 互动实验 | 在浏览器里训练一个小型神经网络分类器 |
| Mini Games | [games.taobuilds.cc](https://games.taobuilds.cc/) | 亲子与游戏 | 记忆配对、关灯挑战和 2048 |
| Sprout | [growth.taobuilds.cc](https://growth.taobuilds.cc/) | 亲子与成长 | 0–18 岁身高体重生长曲线与分龄指南 |

## 三类站点，各管一件事

### 厂务工程与节能内容

**厂务能源网**和 **Smart Facility** 是一对中英文姊妹站，记录半导体封测厂和精密制造厂公用系统的实际经验：洁净室空调、空压站、循环水、冷冻水、PCW 工艺冷却水、变压器与设备维护。近期新增的几篇文章包括：

- 冷却塔补水与排污计算，以及如何用浓缩倍数控制补水量；
- 冷冻水系统“小温差综合征”的诊断与治理；
- 封测厂 PCW 工艺冷却水从提高供水温度到自然冷却的优化路线；
- 空压机余热回收、冷机系统优化与光伏投资测算等。

### 工程计算与实用工具

**ProEngineerCalc** 把常用的工程选型估算做成在线计算器，每个工具都列出输入、结果和计算依据，支持中英文切换。除了服务器复制、温湿度换算、线径压降等基础工具，最近新增了两个偏厂务运维的计算器：

- **冷却塔补水量计算器**：按循环水量、冷却温差、浓缩倍数和漂水率估算蒸发、排污与总补水；
- **空压机比功率与耗电计算器**：按运行功率、排气量、运行时间与电价计算比功率、单位气耗与年电费。

**TaoBuilds Tools** 则是一个纯前端的单位换算器，覆盖长度、质量、温度、压力、流量、能量、功率、力、角度、频率、数据量等 15 个类别，带快捷分类和“复制结果”。

### 互动实验与亲子工具

**Physics Lab** 用动画演示单摆和弹簧振子，可以改变摆长、质量、劲度系数与阻尼，实时观察周期和能量变化；**AI Lab** 直接在浏览器里训练一个小型神经网络，可以选择 XOR、环形和螺旋数据集，调整学习率、隐藏单元数量，观察损失曲线。

**Mini Games** 是给孩子也适合大人放松的小合集：记忆配对有不同难度，另外还有 5×5 关灯挑战和 2048，支持方向键、触屏滑动和屏幕按钮。**Sprout** 则提供 0–18 岁生长曲线记录与分龄指南，所有数据只保存在本地浏览器，并支持导出 CSV 与 JSON 备份恢复。

## 这些站点是怎么搭起来的

- 主站是 Jekyll 静态博客，由 GitHub Pages 托管；
- 厂务能源网和 Smart Facility 用 Hexo 生成，部署在 Vercel；
- ProEngineerCalc 是 Next.js + TypeScript 应用，同样部署在 Vercel；
- 其余小站都是单文件静态页面，没有构建步骤，打开即用，多语言文案直接写在前端字典里。

这样的组合让每个站都能独立更新，又可以通过主站互相链接：想读文章去博客，想算参数去计算器，想动手试试去实验室和小游戏。

## 接下来

后面会继续把现场遇到的问题整理成文章，也会给计算器补上更多校验用例和计算依据。如果你恰好也是做厂务、动力或设备管理的，欢迎从上面任意一个入口逛起；发现错误或有想看的主题，可以通过 GitHub 找到我。

希望这张地图能让你更快找到需要的东西。
