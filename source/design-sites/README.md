# 审美网站动效

| 预览 | 时长 | 用法 |
| --- | --- | --- |
| [082 Logo 矩阵翻转入场](https://jiangjinhong181-spec.github.io/footage-library/#082) | 3 秒 | 两排图标错时翻转，英文名随后显现。 |
| [083 Mac 浏览器录屏展示框](https://jiangjinhong181-spec.github.io/footage-library/#083) | 9 秒 | 固定标签和地址栏，仅在圆角窗口内播放网页操作。 |
| [084 多网站片尾清单](https://jiangjinhong181-spec.github.io/footage-library/#084) | 3 秒 | 图标和名称依次上浮淡入，留时间截图。 |

片头背景可参考 [046 粒子人像拖尾](https://jiangjinhong181-spec.github.io/footage-library/#046)。此处预览使用纯色背景。输出均为 1920 × 1080、30 fps、无声 MP4。

## 替换素材

安装 Python 3.10+ 和带 libx264 的 FFmpeg，把 ffmpeg 加入 PATH。在当前目录准备字体 bold.ttf 和自己的素材。示例中的品牌标识和网站内容归各权利人所有。

把以下内容保存为 sites.json。每项为显示名和相对 JSON 文件的方形 PNG 路径，按口播顺序排列，最多十项。片头和片尾共用一份清单。

    [["Studio A", "a.png"], ["Studio B", "b.png"]]

录屏先裁掉浏览器外框。画面会铺满 1814 × 814 的内容区，建议按该比例准备视频，时长跟随录屏。

    python3 -m pip install numpy Pillow opencv-python-headless
    python3 render.py 082 intro.mp4 --font bold.ttf --items sites.json --seconds 3 --background '#18191d'
    python3 render.py 083 demo.mp4 --font bold.ttf --video capture.mp4 --title 'Studio A' --url example.org
    python3 render.py 084 outro.mp4 --font bold.ttf --items sites.json --seconds 3
