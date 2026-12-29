# DAY61 오즈 카페 배포 계획

| 대상 | 내 컴퓨터에서 실행하는 곳 | AWS에 배포할 곳 | 역할 |
| --- | --- | --- | --- |
| 화면 파일 | http://localhost:5173 (Vite) | Amazon S3 버킷 | npm run build로 만든 dist 폴더의 index.html과 assets를 브라우저에 제공한다. |
| API 서버 | http://localhost:8081 (Express) | Amazon EC2 인스턴스 | server 폴더의 Node.js 앱을 실행하고 메뉴와 주문 요청에 응답한다. |

브라우저는 S3에서 화면 파일을 받아 React 앱을 실행한다.
앱은 VITE_API_URL에 설정한 EC2의 API 주소로 GET /menus를 요청한다.
API 서버는 TiDB Cloud에서 메뉴를 조회해 JSON으로 반환한다.
