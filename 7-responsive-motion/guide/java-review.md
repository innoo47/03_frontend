# 자바 과정 복습 (KDT 백엔드 28기 · 10-22 ~ 12-14)

수강생과 이야기하기 위한 핵심만. 기초 프로젝트 저장 방식은 추측(DB 수업 전 진행).

## 1. 자바 기초
- 기본형 8개: byte short int long float double char boolean (소문자 = 기본형, 대문자 = 객체)
- int vs Integer: Integer 는 객체 → null 가능 · 컬렉션은 List<Integer> 만 (오토박싱)
- 문자열 비교는 equals: == 는 주소, equals 는 내용. "a" == "a" 가 true 인 건 문자열 풀 때문(우연)
- .java → javac → .class(바이트코드, OS 무관 하나) → OS별 JVM 이 실행(JIT). 미리 타입 검사 + 어디서나 실행
- 배열 기본값: 숫자 0 · boolean false · 객체 null. 지역 변수는 기본값 없음
- 향상된 for: 속은 Iterator · 인덱스 없음. 돌면서 지우면 ConcurrentModificationException → removeIf
- switch: break 없으면 아래로 흘러감. Java 14+ `case 1 ->` 는 안 흘러감
- final = 한 번만 대입(객체 하나마다). 상수 = static final (클래스에 하나). final List 도 add 는 됨

## 2. 클래스 · 상속 · 인터페이스
- 클래스 = 붕어빵 틀, 객체(인스턴스) = 붕어빵
- 생성자를 하나라도 만들면 기본 생성자 사라짐 → JPA 엔티티는 `protected User() {}` 또는 @NoArgsConstructor
- static = 객체가 아니라 클래스에 붙음 (Math.max). main 이 static 인 이유: 시작할 때 객체가 없음
- 오버로딩 = 같은 이름 · 다른 매개변수 / 오버라이딩 = 자식이 부모 메서드를 다시 씀(@Override)
- 접근: private < (없음 = 같은 패키지) < protected(+자식) < public
- 추상 클래스 = 덜 만든 부모(필드 · 생성자 있음, 하나만 상속) / 인터페이스 = 약속 목록(여러 개 구현, Java 8 default 메서드)
- 다중 상속 금지 이유: 다이아몬드 문제
- 다형성: `List<String> list = new ArrayList<>();` → 쓰는 쪽 코드를 안 고치고 갈아 끼움

## 3. 컬렉션 · 함수형 · IO · 스레드
- List(순서 · 중복) / Set(중복 없음) / Map(키 · 값, 같은 키 put 은 덮어씀)
- ArrayList(찾기 빠름 · 실무 대부분) vs LinkedList(중간 넣기 빠름 · 찾기 느림)
- 제네릭: 컴파일 때 타입 검사 · 형변환 불필요
- 람다 `x -> x * 2` = JS `x => x * 2`. stream filter / map / toList = JS 배열 메서드, 원본 안 바뀜
- 예외: checked(IOException, 처리 강제) / unchecked(NullPointerException). finally 는 늘 실행. try(자원) 자동 close
- 스레드: Java 는 여러 일꾼이 같은 메모리를 동시에 씀 → 경쟁 상태 → synchronized · AtomicInteger (좁은 부분만 잠금)
- JS 는 싱글 스레드 + 이벤트 루프
- Spring: 요청 하나 = 스레드 하나 → Bean(공용 객체)에 사용자별 상태를 두지 않음

## 4. 객체지향 설계
- SOLID
  - S 단일 책임: 바뀌는 이유가 하나
  - O 개방-폐쇄: 고치지 말고 새 클래스를 더해서 확장
  - L 리스코프 치환: 자식이 부모 약속을 깨면 안 됨(펭귄은 못 남)
  - I 인터페이스 분리: 작게 쪼갬
  - D 의존 역전: 구체 클래스 말고 인터페이스에 의존
- POJO = Plain Old Java Object. 프레임워크에 안 묶인 평범한 클래스 (Spring 의 출발점)
- 결합도는 낮게(서로 덜 얽힘) · 응집도는 높게(한 클래스는 한 주제)
- 상속(is-a)보다 조합(has-a): 부품을 필드로 들고 갈아 끼움

## 5. 디자인패턴
- 싱글톤: 하나만. static 과 달리 진짜 객체 → 인터페이스 · DI 가능. Spring Bean 기본
- 어댑터: 모양 맞추는 변환기(돼지코). 외부 API · SDK · 옛 코드 감싸기
- 프록시: 앞에 선 대리인(권한 · 캐시 · 로그). @Transactional · JPA 지연 로딩. 미들웨어와 비슷하나 객체 하나 단위
- 데코레이터: 감싸며 기능 추가(커피 + 샷). BufferedReader(new InputStreamReader(...))
- 옵저버: 구독자에게 알림 = JS addEventListener · Spring @EventListener
- 파사드: 복잡한 것을 창구 하나로. Service 계층
- 전략: 방법 갈아 끼우기(할인 · 결제). Comparator · DI

## 6. 관계형 DB · SQL
- PK = 고유 번호 / FK = 다른 테이블 PK 를 가리킴(무결성)
- 정규화: 중복 없애서 한 곳만 고치게. 실무는 보통 3정규형
- 1:N → N 쪽에 FK (comment.post_id). N:M → 중간 테이블
- WHERE 는 묶기 전 줄을, HAVING 은 GROUP BY 로 묶은 뒤 묶음을 거름
- INNER JOIN = 양쪽 짝 있는 것만 / LEFT JOIN = 왼쪽 전부(없으면 NULL)
- 인덱스 = 책 찾아보기. 많으면 쓰기(INSERT · UPDATE)가 느려짐
- 서브쿼리 = 쿼리 안 쿼리 / WITH = 이름 붙인 임시 테이블 / View = 저장한 쿼리
- Window Function: GROUP BY 처럼 줄을 합치지 않고 옆에 칸을 붙임(ROW_NUMBER · 그룹별 상위 N)

## 7. JDBC · 트랜잭션
- 단계: JDBC(SQL 직접) → JdbcTemplate(반복 코드 제거, RowMapper) → JPA(ORM)
- DriverManager: URL 로 드라이버를 골라 연결. 실무는 커넥션 풀(HikariCP)
- PreparedStatement `?`: 구조를 먼저 확정하고 값은 빈칸에 → SQL 인젝션 방지
- 트랜잭션 = 묶음 처리(all or nothing). commit 확정 / rollback 취소. JDBC 기본은 자동 커밋
- ACID: 원자성(전부 아니면 전무) · 일관성(규칙 유지) · 격리성(중간 상태 안 보임) · 지속성(커밋하면 남음)

## 8. Spring 으로 이어지는 것 (1월)
- Bean = Spring 이 만들어 보관하고 넣어 주는 객체(기본 싱글톤)
- DI = 필요한 부품을 직접 new 하지 않고 바깥에서 받음 → 갈아 끼우기 · 테스트 · 프록시(@Transactional)
- 무엇을 끼울지는 실행할 때 설정으로 고름(@Profile: 개발 H2 / 운영 MySQL)
- 계층: Controller(홀) / Service(주방 · 규칙) / Repository(창고)

## 9. 기초 프로젝트 (11-10 ~ 11-27, Q&A 게시판)
- DB 수업 전이라 메모리(List · Map)나 파일 IO 로 저장했을 수 있음 (추측, 확인 필요)
- CRUD = 글쓰기 · 보기 · 수정 · 삭제 = INSERT/SELECT/UPDATE/DELETE = POST/GET/PUT/DELETE
- Git: 브랜치(곁가지) · PR(합쳐 달라는 요청 + 리뷰) · 충돌(같은 줄을 다르게 고침)

## 프론트엔드 수업에 다리 놓기
- 옵저버 패턴 → addEventListener
- 스레드 · 동시성 → JS 싱글 스레드 · 이벤트 루프
- CRUD · 계층 → fetch 로 API 부르기 (12-28)
