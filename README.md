# 词觉中枢

英语阅读背词与抗遗忘网站。纯前端，数据存本机浏览器。

## 在线使用

https://game-knight999.github.io/wordbook/

## 手机使用

用手机浏览器打开上面的链接即可，建议添加到主屏幕。
手机与电脑数据不互通，换设备前请用首页“导出 JSON 备份”迁移。

## 主要功能

* 阅读文章划词加入生词本，内置 77 万词 ECDICT 分片词库
* 5 词一组、16 步背词循环，会读+会认双项检测
* 语境补测与“没背下来”归档
* 低频 7 天 / 高频 21 天抗遗忘
* 今日复习、统计、未来 3/5/7 天导出、离线 HTML、A4 打印
* 内置文章：系统文章 16、高考真题 176、各省模拟 755
* 支持自建学习目录、上传 txt、自定义标题、目录进度
* 阅读增强：生词高亮、生词率、整篇朗读、句法解析、按待强化词筛文章
* 未来 7/14/30 天负载预测、周通关质量统计、成就墙与称号
* Anki CSV 导出、本地快照回滚（最近 3 份）、WebDAV 上传/拉取（不含 Key）
* PWA：可添加到主屏幕（http/https 下注册 Service Worker 离线缓存）

## 翻译

不填 Key 也能用，默认走免费匿名翻译；设置里可选填自定义 API。

## 部署文件

* index.html
* dict.js
* dict/（470 个分片文件）
* articles/pack.js
* articles/pack\_gk.js
* articles/pack\_sim.js
* manifest.webmanifest
* sw.js
* favicon.svg（PWA 图标）

