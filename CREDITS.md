# Credits

## 移植自 Bencho 的免费组件

以下组件按 bencho.dev 免费区块（Free, MIT）的原始组件源码 1:1 移植为原生 HTML/CSS/JS：

| 本库组件 | 上游组件 | 许可 |
| --- | --- | --- |
| `blocks/tilt.html` | Tilt | MIT |
| `blocks/like.html` | Like | MIT |
| `blocks/image-compare.html` | Compare（image-compare） | MIT |
| `blocks/signature.html` | Signature | MIT |
| `blocks/card-swap.html` | Card Swap | MIT |
| `blocks/context-meter.html` | Context Meter | MIT |
| `blocks/stacked-bars.html` | Stacked Bars | MIT |
| `blocks/huddle.html` | Huddle | MIT |

上游版权归 Bencho 作者所有，原许可声明：

> The free blocks are MIT.

移植时保留了与原组件一致的几何尺寸、弹簧参数、动画曲线与可调参数名；原组件依赖的 React / framer-motion 已替换为原生 CSS transition 与手写弹簧积分。

## 演示素材

`assets/butterfly.jpg`、`assets/xray.jpg`、`assets/yak.jpg`、`assets/mount.jpg`、`assets/flower.jpg`、`assets/mountain2.jpg`、`assets/one.jpg`、`assets/four.jpg` 来自 Bencho 的演示图，仅作为这几个组件的示例底图，版权归原作者。替换成自己的图片不会影响组件行为。

## 未移植的部分

Bencho 的 **Pro** 区块为付费授权，许可明确写明可以使用但 **不得再以 block 的形式转发**，因此本库不包含 Pro 组件。
