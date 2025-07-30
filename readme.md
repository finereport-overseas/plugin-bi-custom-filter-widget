# 自定义过滤组件

## 构建

前端代码需要手动构建并提交产物：
```bash
pnpm build # pwd: ./src/web
```

插件打包：
```bash
ant # pwd: .
```

## 部署

> 一般情况下，代码合并后插件会自动打包并上传到 CRM，但如果改动了 [login.html](src/web/src/modules/login/login.html)，目前则需要手动将该文件部署到服务器上。

服务器信息：
| Host | User | Pass | Loc |
| --- | --- | --- | --- |
| 139.224.116.99 | root | 联系 @Jimmy.Chai @Xavier.Meng | /usr/share/nginx/html/usercenterlogin/login.html |

## 接口文档

| 服务 | 网址 | 密码 |
| --- | --- | --- |
| ticket 获取 code | https://sldb06mchq.apifox.cn/api-75632932 | N0Fe3wdJ |
| CAS 认证 | https://kms.fineres.com/pages/viewpage.action?pageId=477201315 | - |
| 社区服务 | https://3mn3rd6lyh.apifox.cn | PGikSQb5 |

## 帮助链接

[文档系统表](https://kms.fineres.com/pages/viewpage.action?pageId=315268677)

[各服务通行证对接进展](https://kms.fineres.com/pages/viewpage.action?pageId=601037035)