# vw-website2027

大众中国官网与小程序品牌与体验升级提案。当前共 79 页，采用固定 16:9 HTML 幻灯片。

## 演示

在线演示：[https://elya55.github.io/vw-website2027/](https://elya55.github.io/vw-website2027/)

直接打开 `index.html` 即可离线演示，分享时请保留完整目录。

也可以在本目录启动静态服务：

```bash
python3 -m http.server 8871
```

然后访问 `http://localhost:8871/`。

## 发布

GitHub Pages 从 `main` 分支的根目录自动发布。更新本项目文件并推送到 `main` 后，等待 [Actions 部署](https://github.com/elya55/vw-website2027/actions)成功，在线演示即会更新。

根目录的 `.nojekyll` 用于直接发布静态文件，保留图片、字体与视频的原始路径。

## 目录

- `slides/`：每页独立 HTML。
- `assets/`：图片、视频、字体与其他本地素材。
- `scripts/`、`styles/`：播放器、交互和样式。
- `style-options/`：样式方案预览。
- `README.txt`、`讲者提纲.txt`、`素材与视觉说明.txt`：演示说明与编辑资料。

本地 `backups/` 历史备份与系统临时文件不纳入版本管理。素材用于本项目提案，保留其原有权利归属。
