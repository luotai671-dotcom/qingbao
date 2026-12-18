@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动 机场情报观察站 本地 HTTP 预览服务（含 23 家 /go/ 服务端 302 跳转）...
start "" "http://127.0.0.1:4321/"
node server/server.mjs
pause
