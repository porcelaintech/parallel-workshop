# 给 Agent 的安装说明 · 智囊 Braintrust

## Windows · 复制以下整段

```text
请在这台 Windows x64 电脑上安装并打开智囊。若我提供了候选 EXE 和 SHA-256，按指定版本校验该文件。否则从 https://github.com/porcelaintech/parallel-workshop/releases/latest 获取最新正式版，只下载标签对应的 Braintrust-Setup-<版本>.exe，并用 Get-FileHash -Algorithm SHA256 与 GitHub 附件摘要比对。遇到已知有启动问题的原始 v0.6.1、文件缺失、摘要缺失或不符时，请停止并说明。核对通过后运行 EXE，按系统提示安装，从桌面 Braintrust 打开，确认工作台可用后报告版本和结果。保留原有数据，不要安装浏览器扩展。若不能操作本机，请说明。
```

## macOS · 复制以下整段

```text
请在这台 Mac 安装并打开「智囊」。请直接使用你的本机终端工具执行下面命令；如果平台弹出执行授权，按平台正常授权继续。

curl -fsSL https://raw.githubusercontent.com/porcelaintech/parallel-workshop/main/install.sh | bash

安装器负责下载、版本查询和校验。执行失败后再根据具体错误处理；完成后简短报告结果。如果你只有云端终端、不能操作本机，请立即说明。
```
