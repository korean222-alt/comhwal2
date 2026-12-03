/* 2과목 04~06강: 데이터 계산 */
L({id:'e04',s:2,n:4,t:'수식 · 셀 참조 · 오류 메시지',area:'데이터 계산 · 셀 참조 방식, 수식 입력·편집, 내장 함수 수식, 시트·통합 문서 간 수식, 오류 메시지 처리',
hook:'$ 하나 위치로 정답이 바뀐다. <b>F4 순서</b>와 <b>오류값 8개</b>는 공짜 점수.',
secs:[
{h:'수식과 연산자',say:'수식은 <b>등호로 시작</b>해. 연산자 우선순위에서 함정이 하나 있어. 엑셀에서는 <b>음수 부호가 거듭제곱보다 먼저</b> 계산돼. 그래서 등호 마이너스 2 거듭제곱 2는 <b>4</b>야. 그리고 문자 연결 연산자 앰퍼샌드는 더하기보다 나중에 계산해. 수식 자체를 셀에 보이게 하려면 <b>Ctrl+물결표</b>.',
html:`<div class="tw"><table><tr><th>종류</th><th>연산자</th></tr><tr><td>산술</td><td><code>+ - * / % ^</code>(거듭제곱)</td></tr><tr><td>비교</td><td><code>= &gt; &lt; &gt;= &lt;= &lt;&gt;</code>(같지 않음) → 결과 TRUE/FALSE</td></tr><tr><td>텍스트 연결</td><td><code>&amp;</code> 예) <code>="컴활"&amp;"2급"</code> → 컴활2급</td></tr><tr><td>참조</td><td><code>:</code> 범위(A1:B3), <code>,</code> 합집합(A1,C3), <b>공백</b> 교집합(A1:C3 B2:D4 → 겹치는 셀)</td></tr></table></div>
<p>우선순위: <mark>참조 연산자(: 공백 ,) → 음수(-) → % → ^ → * / → + - → &amp; → 비교 연산자</mark></p>
<ul><li><code>=2+3*2^2</code> → 2 + 3×4 = <b>14</b></li><li><code>=-2^2</code> → (-2)² = <b>4</b> (음수 부호가 먼저)</li><li><code>=5&amp;3+2</code> → 5 &amp; 5 = <b>55</b> (덧셈 먼저, 연결은 나중)</li><li>같은 순위는 왼쪽부터: <code>=10/2*5</code> → <b>25</b></li></ul>
<ul><li>수식 보기/값 보기 전환 <kbd>Ctrl</kbd>+<kbd>~</kbd>. 함수 마법사 <kbd>Shift</kbd>+<kbd>F3</kbd>. 자동 합계 <kbd>Alt</kbd>+<kbd>=</kbd>.</li><li>계산 옵션이 수동이면 <kbd>F9</kbd>(전체 재계산). 수식 편집 중 일부를 선택하고 <kbd>F9</kbd> → 그 부분이 값으로 바뀜.</li><li>수식 분석: <b>참조되는 셀 추적</b>(이 수식이 쓰는 셀), <b>참조하는 셀 추적</b>(이 셀을 쓰는 수식), 수식 계산(단계별), 오류 검사, 조사식 창.</li></ul>`},
{h:'셀 참조: 상대 · 절대 · 혼합',say:'<b>상대 참조는 복사하면 따라 움직이고</b>, <b>절대 참조는 달러를 붙여서 고정</b>, <b>혼합 참조는 행이나 열 중 하나만 고정</b>해. 수식에서 셀 주소를 누르고 <b>F4</b>를 누르면 순서대로 바뀌어. <b>A1, 달러 A 달러 1, A 달러 1, 달러 A 1</b>, 그리고 다시 A1. 아래 실험기에서 F4를 눌러봐.',
html:`<div class="tw"><table><tr><th>형태</th><th>이름</th><th>복사하면</th></tr><tr><td><code>A1</code></td><td>상대 참조</td><td>행·열 모두 이동한 만큼 바뀜</td></tr><tr><td><code>$A$1</code></td><td>절대 참조</td><td>항상 A1 고정</td></tr><tr><td><code>A$1</code></td><td>혼합 참조(행 고정)</td><td>열만 바뀜</td></tr><tr><td><code>$A1</code></td><td>혼합 참조(열 고정)</td><td>행만 바뀜</td></tr></table></div>
<p><kbd>F4</kbd> 순서: <mark>A1 → $A$1 → A$1 → $A1 → A1</mark></p>
<ul><li>예) C2의 <code>=$A2*B$1</code>을 D3에 복사(오른쪽 1, 아래 1) → <code>=$A3*C$1</code></li><li>예) 구구단 표: B2에 <code>=$A2*B$1</code> 하나만 쓰고 전체로 복사.</li><li>R1C1 참조 스타일: R행번호C열번호. 옵션 &gt; 수식에서 전환.</li></ul>`,w:'ref'},
{h:'다른 시트 · 다른 통합 문서 참조',say:'다른 시트는 <b>시트 이름 느낌표 셀 주소</b>. 시트 이름에 공백이 있으면 <b>작은따옴표로 감싸</b>. 다른 통합 문서는 파일 이름을 <b>대괄호</b>로 감싸. 여러 시트의 같은 셀을 한꺼번에 더하는 <b>3차원 참조</b>는 시트1 콜론 시트3 느낌표 B2처럼 써.',
html:`<div class="tw"><table><tr><th>상황</th><th>형식</th></tr><tr><td>다른 시트</td><td><code>=Sheet2!A1</code></td></tr><tr><td>시트 이름에 공백·특수문자</td><td><code>='1월 매출'!A1</code> (작은따옴표)</td></tr><tr><td>다른 통합 문서(열려 있음)</td><td><code>=[판매.xlsx]Sheet1!$A$1</code> (대괄호)</td></tr><tr><td>다른 통합 문서(닫혀 있음)</td><td><code>='C:\\자료\\[판매.xlsx]Sheet1'!$A$1</code> (경로 포함)</td></tr><tr><td><b>3차원 참조</b></td><td><code>=SUM(Sheet1:Sheet3!B2)</code> 여러 시트의 같은 위치</td></tr><tr><td>이름 사용</td><td><code>=SUM(매출)</code></td></tr></table></div>
<ul><li>다른 통합 문서를 참조하는 수식은 기본적으로 <b>절대 참조</b>로 들어감.</li><li>3차원 참조는 SUM, AVERAGE, COUNT, MAX, MIN 같은 함수에 사용. 중간 시트를 추가·삭제하면 범위에 반영됨.</li><li><b>순환 참조</b>: 수식이 자기 자신 셀을 (직간접으로) 참조 → 경고 메시지, 결과가 0이나 마지막 값으로 표시.</li></ul>`},
{h:'오류 메시지 (최빈출)',say:'오류값은 원인과 짝지어 외워. <b>DIV/0는 0으로 나눴을 때</b>, <b>N/A는 찾는 값이 없을 때</b>, <b>NAME은 함수 이름을 틀렸을 때</b>, <b>NULL은 교집합이 없을 때</b>, <b>NUM은 숫자가 너무 크거나 잘못됐을 때</b>, <b>REF는 참조한 셀이 지워졌을 때</b>, <b>VALUE는 숫자 자리에 문자가 들어갔을 때</b>. 샵이 여러 개 나오는 건 오류가 아니라 <b>셀 너비가 좁은 것</b>이야.',
html:`<div class="tw"><table><tr><th>오류</th><th>원인</th></tr>
<tr><td><code>#####</code></td><td>숫자·날짜가 <b>셀 너비보다 길 때</b>, 음수 날짜·시간</td></tr>
<tr><td><code>#DIV/0!</code></td><td><b>0이나 빈 셀로 나눔</b></td></tr>
<tr><td><code>#N/A</code></td><td><b>찾는 값이 없음</b> (VLOOKUP, MATCH 등), 사용할 수 없는 값</td></tr>
<tr><td><code>#NAME?</code></td><td><b>함수 이름 오타</b>, 정의되지 않은 이름, 텍스트에 큰따옴표 누락</td></tr>
<tr><td><code>#NULL!</code></td><td>공백(교집합) 연산자로 지정한 두 범위가 <b>겹치지 않음</b></td></tr>
<tr><td><code>#NUM!</code></td><td>숫자가 <b>너무 크거나 작음</b>, 잘못된 숫자 인수 (음수의 제곱근 등)</td></tr>
<tr><td><code>#REF!</code></td><td>참조한 셀이 <b>삭제</b>되어 참조가 유효하지 않음</td></tr>
<tr><td><code>#VALUE!</code></td><td>잘못된 <b>인수·피연산자 형식</b> (숫자 자리에 문자: <code>="A"+1</code>)</td></tr>
<tr><td><code>#SPILL!</code></td><td>동적 배열 결과가 펼쳐질 자리에 다른 데이터가 있음</td></tr></table></div>
<p>처리: <code>=IFERROR(수식, 오류일 때 값)</code>. 셀 왼쪽 위 녹색 삼각형 = 오류 검사 표시(숫자로 저장된 텍스트 등).</p>`}
],
keys:['수식은 <b>=</b>로 시작 / 수식 보기 <b>Ctrl+~</b> / 함수 마법사 <b>Shift+F3</b> / 자동 합계 <b>Alt+=</b>','우선순위: 참조 → <b>음수</b> → % → <b>^</b> → */ → +- → <b>&amp;</b> → 비교 / <b>=-2^2 → 4</b>','참조 연산자: <b>:</b> 범위 · <b>,</b> 합집합 · <b>공백</b> 교집합','<b>F4</b>: A1 → <b>$A$1</b> → <b>A$1</b> → <b>$A1</b> → A1','다른 시트 <b>Sheet2!A1</b> · 공백 있으면 <b>\'1월 매출\'!A1</b> · 다른 파일 <b>[판매.xlsx]</b> · 3차원 <b>Sheet1:Sheet3!B2</b>','<b>#DIV/0!</b> 0으로 나눔 · <b>#N/A</b> 값 없음 · <b>#NAME?</b> 이름 오타 · <b>#NULL!</b> 교집합 없음','<b>#NUM!</b> 숫자 이상 · <b>#REF!</b> 참조 셀 삭제 · <b>#VALUE!</b> 형식 잘못 · <b>####</b> 너비 부족'],
qs:[
['수식 =2+3*2^2의 결과는?',['14','22','50','100'],0,'^ 먼저: 2²=4 → 3×4=12 → 2+12=14.'],
['Excel에서 수식 =-2^2의 결과는?',['-4','4','0','#VALUE!'],1,'엑셀은 음수 부호(-)를 ^보다 먼저 계산 → (-2)² = 4.'],
['수식 =5&3+2의 결과는?',['10','532','55','8'],2,'덧셈이 &보다 먼저: 3+2=5 → "5"&"5" = 55.'],
['셀 주소를 입력한 뒤 F4 키를 반복해서 누를 때 바뀌는 순서로 옳은 것은?',['A1 → $A$1 → A$1 → $A1','A1 → $A1 → A$1 → $A$1','A1 → A$1 → $A1 → $A$1','A1 → $A$1 → $A1 → A$1'],0,'절대 → 행 고정 → 열 고정 → 상대.'],
['C2 셀에 입력된 수식 =$A2*B$1을 D3 셀에 복사했을 때의 수식은?',['=$A3*C$1','=$A2*C$1','=$A3*B$1','=$B3*C$2'],0,'오른쪽 1, 아래 1 이동: $A2 → $A3(열 고정), B$1 → C$1(행 고정).'],
['C3 셀의 수식 =A$1+$B2를 E5 셀에 복사했을 때의 수식은?',['=C$1+$B4','=A$1+$B4','=C$3+$D4','=C$1+$D2'],0,'오른쪽 2, 아래 2: A$1 → C$1, $B2 → $B4.'],
['시트 이름이 "1월 매출"인 시트의 A1 셀을 참조하는 수식으로 옳은 것은?',['=1월 매출!A1','=\'1월 매출\'!A1','="1월 매출"!A1','=[1월 매출]A1'],1,'시트 이름에 공백이 있으면 작은따옴표로 감싸.'],
['Sheet1부터 Sheet3까지의 B2 셀 값을 모두 더하는 수식으로 옳은 것은?',['=SUM(Sheet1:Sheet3!B2)','=SUM(Sheet1!B2:Sheet3!B2)','=SUM(Sheet1-Sheet3!B2)','=SUM([Sheet1:Sheet3]B2)'],0,'3차원 참조: 첫시트:마지막시트!셀.'],
['=SUM(A1:C3 B2:D4)처럼 두 범위 사이에 공백을 넣었을 때 계산되는 범위는?',['두 범위를 합친 전체','두 범위가 겹치는 B2:C3','A1:D4 전체','첫 번째 범위만'],1,'공백 = 교집합 연산자.'],
['어떤 수를 0으로 나누었을 때 표시되는 오류는?',['#NUM!','#DIV/0!','#VALUE!','#NULL!'],1,'#DIV/0!.'],
['함수 이름을 잘못 입력했을 때(예: =SUMM(A1:A3)) 표시되는 오류는?',['#NAME?','#REF!','#N/A','#VALUE!'],0,'#NAME? = 인식할 수 없는 이름.'],
['수식에서 참조하던 셀이 삭제되었을 때 표시되는 오류는?',['#NULL!','#REF!','#N/A','#DIV/0!'],1,'#REF! = 유효하지 않은 참조.'],
['VLOOKUP 함수에서 찾으려는 값이 범위에 없을 때 표시되는 오류는?',['#N/A','#NAME?','#NUM!','#VALUE!'],0,'#N/A = 찾는 값 없음.'],
['숫자를 입력해야 할 자리에 문자가 들어가 계산할 수 없을 때(예: ="가"+1) 표시되는 오류는?',['#NUM!','#VALUE!','#NULL!','#REF!'],1,'#VALUE! = 잘못된 형식의 인수.'],
['셀에 #####이 표시되는 원인으로 옳은 것은?',['수식에 오류가 있다','숫자 데이터가 셀 너비보다 길다','참조한 셀이 삭제되었다','함수 이름이 틀렸다'],1,'#####은 셀 너비 부족(또는 음수 날짜).']
]});

L({id:'e05',s:2,n:5,t:'함수 ① 수학 · 통계 함수',area:'데이터 계산 · 내장 함수 (2급 출제 범위: 수학과 삼각 함수, 통계 함수)',
hook:'INT와 TRUNC의 음수, ROUND의 음수 자릿수, SUMIF와 SUMIFS의 <b>인수 순서</b>. 이게 다 나온다.',
secs:[
{h:'2급 함수 출제 범위 한눈에',say:'2급에 나오는 함수는 출제기준에 딱 정해져 있어. <b>날짜와 시간, 논리, 데이터베이스, 문자열, 수학과 삼각, 찾기와 참조, 통계</b>. 재무 함수와 정보 함수는 2급 범위가 아니야. 이번 강에서 수학과 통계, 다음 강에서 나머지를 끝낼게.',
html:`<div class="tw"><table><tr><th>분류</th><th>2급 출제 함수 (2027~2029 동일)</th></tr><tr><td>수학과 삼각</td><td>ABS, INT, MOD, POWER, RAND, RANDBETWEEN, ROUND, ROUNDDOWN, ROUNDUP, SUM, SUMIF, SUMIFS, TRUNC</td></tr><tr><td>통계</td><td>AVERAGE, AVERAGEA, AVERAGEIF, AVERAGEIFS, COUNT, COUNTA, COUNTBLANK, COUNTIF, COUNTIFS, LARGE, MAX, MAXA, MEDIAN, MIN, MINA, MODE.SNGL, RANK.EQ, SMALL, STDEV.S, VAR.S</td></tr><tr><td>문자열</td><td>FIND, LEFT, LEN, LOWER, MID, PROPER, RIGHT, SEARCH, TRIM, UPPER</td></tr><tr><td>날짜와 시간</td><td>DATE, DAY, DAYS, EDATE, EOMONTH, HOUR, MINUTE, MONTH, NOW, SECOND, TIME, TODAY, WEEKDAY, WORKDAY, YEAR</td></tr><tr><td>논리</td><td>AND, FALSE, IF, IFS, IFERROR, NOT, OR, TRUE, SWITCH</td></tr><tr><td>찾기와 참조</td><td>CHOOSE, COLUMN, COLUMNS, HLOOKUP, INDEX, MATCH, ROW, ROWS, VLOOKUP</td></tr><tr><td>데이터베이스</td><td>DAVERAGE, DCOUNT, DCOUNTA, DMAX, DMIN, DSUM</td></tr><tr><td>재무 · 정보</td><td>2급 범위 아님</td></tr></table></div>
<p class="note">출처: 대한상공회의소 컴퓨터활용능력 2급 출제기준 대조표의 스프레드시트 함수 출제 범위(*주1).</p>`},
{h:'수학 함수',say:'반올림 삼총사. <b>ROUND는 반올림, ROUNDUP은 무조건 올림, ROUNDDOWN은 무조건 내림</b>. 자릿수가 <b>음수면 정수 부분</b>에서 처리해. 마이너스 2면 백의 자리까지 남겨. 그리고 함정. <b>INT는 그 수보다 크지 않은 정수</b>라서 마이너스 3.7은 <b>마이너스 4</b>, <b>TRUNC는 그냥 잘라서</b> 마이너스 3이야. MOD는 나머지인데 <b>부호는 나누는 수를 따라가</b>.',
html:`<div class="tw"><table><tr><th>함수</th><th>기능</th><th>예 → 결과</th></tr>
<tr><td>SUM(범위)</td><td>합계</td><td><code>=SUM(1,2,3)</code> → 6</td></tr>
<tr><td>ROUND(수, 자릿수)</td><td>반올림</td><td><code>=ROUND(3.456,2)</code> → 3.46<br><code>=ROUND(1234.5,-2)</code> → 1200</td></tr>
<tr><td>ROUNDUP(수, 자릿수)</td><td>올림</td><td><code>=ROUNDUP(3.411,1)</code> → 3.5</td></tr>
<tr><td>ROUNDDOWN(수, 자릿수)</td><td>내림</td><td><code>=ROUNDDOWN(3.99,0)</code> → 3</td></tr>
<tr><td>INT(수)</td><td>수보다 크지 않은 가장 큰 정수</td><td><code>=INT(5.9)</code> → 5<br><code>=INT(-3.7)</code> → <b>-4</b></td></tr>
<tr><td>TRUNC(수, [자릿수])</td><td>지정 자릿수 아래 버림</td><td><code>=TRUNC(-3.7)</code> → <b>-3</b><br><code>=TRUNC(5.678,1)</code> → 5.6</td></tr>
<tr><td>ABS(수)</td><td>절댓값</td><td><code>=ABS(-15)</code> → 15</td></tr>
<tr><td>MOD(수, 나눌 수)</td><td>나머지 (부호는 나눌 수를 따름)</td><td><code>=MOD(17,5)</code> → 2<br><code>=MOD(-7,3)</code> → 2</td></tr>
<tr><td>POWER(수, 지수)</td><td>거듭제곱</td><td><code>=POWER(2,3)</code> → 8</td></tr>
<tr><td>RAND()</td><td>0 이상 1 미만 난수</td><td>계산할 때마다 바뀜</td></tr>
<tr><td>RANDBETWEEN(최소, 최대)</td><td>두 수 사이 정수 난수</td><td><code>=RANDBETWEEN(1,6)</code> → 1~6</td></tr>
<tr><td>SUMIF(조건 범위, 조건, [합계 범위])</td><td>조건에 맞는 셀의 합</td><td><code>=SUMIF(B2:B7,"영업",C2:C7)</code></td></tr>
<tr><td>SUMIFS(<b>합계 범위</b>, 조건 범위1, 조건1, …)</td><td>여러 조건 모두 만족하는 셀의 합</td><td><code>=SUMIFS(C2:C7,B2:B7,"영업",C2:C7,"&gt;=80")</code></td></tr></table></div>
<div class="tip"><b>SUMIF</b>는 합계 범위가 <b>맨 뒤</b>, <b>SUMIFS</b>(그리고 AVERAGEIFS)는 합계(평균) 범위가 <b>맨 앞</b>. 조건은 <code>"&gt;=80"</code>처럼 큰따옴표로, 셀과 비교할 땐 <code>"&gt;="&amp;E1</code>.</div>`},
{h:'통계 함수',say:'개수 세기 삼총사. <b>COUNT는 숫자가 든 셀</b>, <b>COUNTA는 비어 있지 않은 셀</b> 전부, <b>COUNTBLANK는 빈 셀</b>. 그리고 이름 끝에 A가 붙은 <b>AVERAGEA, MAXA, MINA는 텍스트를 0으로, TRUE를 1로</b> 쳐서 계산에 넣어. 순위는 <b>RANK.EQ</b>, 마지막 인수를 생략하거나 0이면 <b>큰 값이 1등</b>, 1이면 작은 값이 1등.',
html:`<div class="tw"><table><tr><th>함수</th><th>기능</th></tr>
<tr><td>AVERAGE(범위)</td><td>평균 (숫자만, 빈 셀·텍스트 제외)</td></tr>
<tr><td>AVERAGEA(범위)</td><td>평균 (텍스트=0, TRUE=1로 포함, 빈 셀 제외)</td></tr>
<tr><td>AVERAGEIF(조건 범위, 조건, [평균 범위])</td><td>조건에 맞는 셀의 평균</td></tr>
<tr><td>AVERAGEIFS(<b>평균 범위</b>, 조건 범위1, 조건1, …)</td><td>여러 조건 평균</td></tr>
<tr><td><b>COUNT</b>(범위)</td><td><b>숫자</b>가 든 셀 개수</td></tr>
<tr><td><b>COUNTA</b>(범위)</td><td><b>비어 있지 않은</b> 셀 개수 (문자 포함)</td></tr>
<tr><td><b>COUNTBLANK</b>(범위)</td><td><b>빈</b> 셀 개수</td></tr>
<tr><td>COUNTIF(범위, 조건)</td><td>조건에 맞는 셀 개수</td></tr>
<tr><td>COUNTIFS(범위1, 조건1, 범위2, 조건2, …)</td><td>여러 조건을 모두 만족하는 셀 개수</td></tr>
<tr><td>MAX / MIN(범위)</td><td>최댓값 / 최솟값</td></tr>
<tr><td>MAXA / MINA(범위)</td><td>텍스트·논리값 포함 최댓값 / 최솟값</td></tr>
<tr><td>LARGE(범위, k)</td><td>k번째로 큰 값</td></tr>
<tr><td>SMALL(범위, k)</td><td>k번째로 작은 값</td></tr>
<tr><td>MEDIAN(범위)</td><td>중간값 (개수가 짝수면 가운데 두 값의 평균)</td></tr>
<tr><td>MODE.SNGL(범위)</td><td>최빈값 (가장 많이 나온 값)</td></tr>
<tr><td><b>RANK.EQ</b>(수, 범위, [방법])</td><td>순위. 방법 0·생략 = <b>내림차순</b>(큰 값 1위), 1 = 오름차순. 같은 값은 같은 순위. 범위는 <b>절대 참조</b>로</td></tr>
<tr><td>STDEV.S(범위)</td><td>표본 표준편차</td></tr>
<tr><td>VAR.S(범위)</td><td>표본 분산</td></tr></table></div>
<p>아래 실험실의 표로 직접 눌러봐. C5는 빈 셀, C7은 "결석"(텍스트)이야.</p>`,w:'fn1'}
],
keys:['<b>ROUND</b> 반올림 · <b>ROUNDUP</b> 올림 · <b>ROUNDDOWN</b> 내림 / 자릿수 <b>-2 = 백의 자리까지</b>','<b>INT(-3.7) = -4</b> / <b>TRUNC(-3.7) = -3</b> / MOD(-7,3) = 2','<b>SUMIF(조건 범위, 조건, 합계 범위)</b> / <b>SUMIFS(합계 범위, 조건 범위, 조건…)</b>','<b>COUNT</b> 숫자 · <b>COUNTA</b> 비어 있지 않은 셀 · <b>COUNTBLANK</b> 빈 셀','A가 붙은 함수(<b>AVERAGEA·MAXA·MINA</b>) = 텍스트 0, TRUE 1로 포함','<b>RANK.EQ</b>(수, $범위$, 0 또는 생략 = 큰 값 1등 / 1 = 작은 값 1등)','LARGE/SMALL = k번째 / MEDIAN = 중간값 / MODE.SNGL = 최빈값 / RANDBETWEEN = 정수 난수'],
qs:[
['=ROUND(3456.789,-2)의 결과는?',['3456.79','3400','3500','3460'],2,'자릿수 -2 → 십의 자리에서 반올림해 백의 자리까지: 3500.'],
['=INT(-5.3)의 결과는?',['-5','-6','5','-5.3'],1,'INT는 그 수보다 크지 않은 가장 큰 정수 → -6.'],
['=TRUNC(-5.3)의 결과는?',['-5','-6','5','-5.3'],0,'TRUNC는 소수점 아래를 그냥 잘라 → -5.'],
['=ROUNDUP(123.451,1)의 결과는?',['123.4','123.5','124','120'],1,'소수 첫째 자리까지 올림 → 123.5.'],
['=MOD(17,5)의 결과는?',['2','3','3.4','5'],0,'17 = 5×3 + 2 → 나머지 2.'],
['=POWER(3,3)+ABS(-3)의 결과는?',['30','24','12','27'],0,'3³ = 27, |-3| = 3 → 30.'],
['A2:A6에 과일 이름, B2:B6에 판매량이 있을 때 "사과"의 판매량 합계를 구하는 수식은?',['=SUMIF(A2:A6,"사과",B2:B6)','=SUMIF(B2:B6,"사과",A2:A6)','=SUMIFS(A2:A6,"사과",B2:B6)','=SUM(A2:A6,"사과")'],0,'SUMIF(조건 범위, 조건, 합계 범위).'],
['SUMIFS 함수의 인수 순서로 옳은 것은?',['조건 범위, 조건, 합계 범위','합계 범위, 조건 범위1, 조건1, …','조건1, 조건 범위1, 합계 범위','합계 범위, 조건1, 조건 범위1, …'],1,'SUMIFS는 합계 범위가 맨 앞.'],
['A1:A6에 10, "결석", (빈 셀), 20, TRUE, 30이 입력되어 있을 때 =COUNT(A1:A6)의 결과는?',['3','4','5','6'],0,'COUNT는 숫자 셀만: 10, 20, 30 → 3. (셀에 입력된 TRUE는 숫자로 세지 않아)'],
['위와 같은 A1:A6 범위에서 =COUNTA(A1:A6)의 결과는?',['3','4','5','6'],2,'COUNTA는 빈 셀만 빼고 전부: 10, "결석", 20, TRUE, 30 → 5.'],
['B2:B6에 점수가 있을 때 80점 이상인 사람 수를 구하는 수식은?',['=COUNT(B2:B6,">=80")','=COUNTIF(B2:B6,">=80")','=COUNTIF(">=80",B2:B6)','=SUMIF(B2:B6,">=80")'],1,'COUNTIF(범위, 조건).'],
['=MEDIAN(10,20,30,40)의 결과는?',['20','25','30','100'],1,'개수가 짝수면 가운데 두 값(20, 30)의 평균 = 25.'],
['=LARGE({90,70,85,95,60},2)의 결과는?',['95','90','85','70'],1,'두 번째로 큰 값: 95 다음 90.'],
['B2:B6에 점수가 있을 때 B2 점수의 순위를 높은 점수가 1등이 되도록 구하는 수식으로 옳은 것은?',['=RANK.EQ(B2,B2:B6,1)','=RANK.EQ(B2,$B$2:$B$6)','=RANK.EQ($B$2:$B$6,B2)','=RANK.EQ(B2,$B$2:$B$6,1)'],1,'방법 생략(0) = 내림차순(큰 값 1등), 범위는 절대 참조.'],
['다음 중 함수와 기능의 연결이 옳지 않은 것은?',['MODE.SNGL - 최빈값','STDEV.S - 표본 표준편차','COUNTBLANK - 공백이 아닌 셀의 개수','RANDBETWEEN - 지정한 두 수 사이의 정수 난수'],2,'COUNTBLANK는 빈 셀의 개수. 비어 있지 않은 셀은 COUNTA.'],
['A1:A5에 10, 20, "없음", 30, 40이 입력되어 있을 때 =AVERAGEA(A1:A5)의 결과는?',['25','20','33.33','100'],1,'AVERAGEA는 텍스트를 0으로 포함: (10+20+0+30+40)/5 = 20.']
]});

L({id:'e06',s:2,n:6,t:'함수 ② 문자 · 날짜 · 논리 · 찾기 · DB',area:'데이터 계산 · 내장 함수 (문자열, 날짜와 시간, 논리, 찾기와 참조, 데이터베이스)',
hook:'VLOOKUP 마지막 인수, WEEKDAY 유형, DSUM 조건 범위. <b>인수 하나</b>로 답이 바뀌는 함수들.',
secs:[
{h:'문자열 함수',say:'LEFT, RIGHT, MID는 글자를 잘라내. MID는 <b>몇 번째부터 몇 글자</b>. 한글도 한 글자로 세. FIND와 SEARCH는 위치를 찾는데, <b>FIND는 대소문자를 구분하고 와일드카드를 못 써</b>, <b>SEARCH는 대소문자를 구분하지 않고 와일드카드를 써</b>. TRIM은 <b>앞뒤 공백은 다 지우고 단어 사이 공백은 하나만</b> 남겨.',
html:`<div class="tw"><table><tr><th>함수</th><th>기능</th><th>예 → 결과</th></tr>
<tr><td>LEFT(문자열, 개수)</td><td>왼쪽에서 개수만큼</td><td><code>=LEFT("컴퓨터활용",2)</code> → 컴퓨</td></tr>
<tr><td>RIGHT(문자열, 개수)</td><td>오른쪽에서 개수만큼</td><td><code>=RIGHT("ABCDE",2)</code> → DE</td></tr>
<tr><td>MID(문자열, 시작, 개수)</td><td>시작 위치부터 개수만큼</td><td><code>=MID("ABCDEFG",3,2)</code> → CD</td></tr>
<tr><td>LEN(문자열)</td><td>글자 수 (공백 포함)</td><td><code>=LEN("Excel 2021")</code> → 10</td></tr>
<tr><td>UPPER / LOWER</td><td>대문자로 / 소문자로</td><td><code>=UPPER("excel")</code> → EXCEL</td></tr>
<tr><td>PROPER</td><td>단어 첫 글자만 대문자</td><td><code>=PROPER("hello world")</code> → Hello World</td></tr>
<tr><td>TRIM</td><td>앞뒤 공백 제거, 단어 사이는 한 칸만</td><td><code>=TRIM("  a   b ")</code> → a b</td></tr>
<tr><td>FIND(찾을 문자, 문자열, [시작])</td><td>위치 반환. <b>대소문자 구분</b>, 와일드카드 X</td><td><code>=FIND("e","Excel")</code> → 4</td></tr>
<tr><td>SEARCH(찾을 문자, 문자열, [시작])</td><td>위치 반환. <b>대소문자 구분 X</b>, 와일드카드 O</td><td><code>=SEARCH("e","Excel")</code> → 1</td></tr></table></div>
<p>문자 연결은 <code>&amp;</code>: <code>=A2&amp;"님"</code>.</p>`},
{h:'날짜와 시간 함수',say:'오늘 날짜는 <b>TODAY</b>, 날짜와 시간까지는 <b>NOW</b>. 기간을 구하는 <b>DAYS는 끝 날짜가 먼저, 시작 날짜가 나중</b>이야. <b>EDATE는 몇 개월 뒤 같은 날</b>, <b>EOMONTH는 몇 개월 뒤 그 달의 마지막 날</b>. WEEKDAY는 유형이 단골. <b>생략하거나 1이면 일요일이 1</b>, <b>2면 월요일이 1</b>이야.',
html:`<div class="tw"><table><tr><th>함수</th><th>기능</th></tr>
<tr><td>TODAY()</td><td>오늘 날짜</td></tr><tr><td>NOW()</td><td>오늘 날짜 + 현재 시간</td></tr>
<tr><td>DATE(연, 월, 일)</td><td>날짜 만들기. 월이 13이면 다음 해 1월로 넘어감</td></tr>
<tr><td>YEAR / MONTH / DAY(날짜)</td><td>연 / 월 / 일 추출</td></tr>
<tr><td>TIME(시, 분, 초)</td><td>시간 만들기</td></tr>
<tr><td>HOUR / MINUTE / SECOND(시간)</td><td>시 / 분 / 초 추출</td></tr>
<tr><td><b>DAYS(끝 날짜, 시작 날짜)</b></td><td>두 날짜 사이 일수</td></tr>
<tr><td><b>EDATE(시작일, 개월 수)</b></td><td>개월 수 전/후의 같은 날(일련번호 → 날짜 서식 필요)</td></tr>
<tr><td><b>EOMONTH(시작일, 개월 수)</b></td><td>개월 수 전/후 달의 <b>마지막 날</b>. 0이면 그 달 말일</td></tr>
<tr><td><b>WEEKDAY(날짜, [유형])</b></td><td>요일 번호. <b>1·생략: 일(1)~토(7)</b> / <b>2: 월(1)~일(7)</b> / 3: 월(0)~일(6)</td></tr>
<tr><td>WORKDAY(시작일, 일수, [휴일])</td><td>주말·휴일을 뺀 일수만큼 지난 날짜</td></tr></table></div>
<ul><li>날짜 빼기: <code>="2027-12-25"-"2027-12-01"</code> → 24 (날짜는 숫자라서 계산 가능).</li><li><code>=EOMONTH("2027-02-10",0)</code> → 2027-02-28 / <code>=EDATE("2027-03-31",-1)</code> → 2027-02-28</li></ul>`},
{h:'논리 함수',say:'IF는 <b>조건, 참일 때, 거짓일 때</b>. 조건이 둘 다 맞아야 하면 <b>AND</b>, 하나만 맞아도 되면 <b>OR</b>. IFS는 조건을 차례로 검사해서 <b>처음 참이 되는</b> 값을 돌려줘. 마지막에 TRUE를 넣으면 나머지 전부라는 뜻. SWITCH는 값이 <b>정확히 일치</b>하는 짝을 찾아 결과를 돌려주고, 없으면 마지막 기본값.',
html:`<div class="tw"><table><tr><th>함수</th><th>기능</th><th>예</th></tr>
<tr><td>IF(조건, 참, 거짓)</td><td>조건에 따라 다른 값</td><td><code>=IF(B2&gt;=60,"합격","불합격")</code></td></tr>
<tr><td>IFS(조건1, 값1, 조건2, 값2, …)</td><td>처음으로 참인 조건의 값</td><td><code>=IFS(B2&gt;=90,"A",B2&gt;=80,"B",TRUE,"C")</code></td></tr>
<tr><td>AND(조건1, 조건2, …)</td><td>모두 참이면 TRUE</td><td><code>=AND(B2&gt;=60,C2&gt;=60)</code></td></tr>
<tr><td>OR(조건1, 조건2, …)</td><td>하나라도 참이면 TRUE</td><td><code>=OR(3&gt;5,2&gt;1)</code> → TRUE</td></tr>
<tr><td>NOT(조건)</td><td>반대</td><td><code>=NOT(TRUE)</code> → FALSE</td></tr>
<tr><td>TRUE() / FALSE()</td><td>논리값 TRUE / FALSE</td><td></td></tr>
<tr><td>IFERROR(값, 오류일 때)</td><td>오류면 대신 표시할 값</td><td><code>=IFERROR(A2/B2,0)</code></td></tr>
<tr><td>SWITCH(식, 값1, 결과1, …, [기본값])</td><td>식과 일치하는 값의 결과</td><td><code>=SWITCH(2,1,"하",2,"중",3,"상")</code> → 중</td></tr></table></div>
<p>중첩 예: <code>=IF(AND(B2&gt;=60,C2&gt;=60),"합격","불합격")</code> → 두 과목 모두 60 이상이면 합격.</p>`},
{h:'찾기와 참조 함수',say:'VLOOKUP은 <b>첫 번째 열에서 값을 찾아 같은 행의 몇 번째 열 값</b>을 가져와. 마지막 인수가 중요해. <b>FALSE나 0이면 정확히 일치</b>, <b>TRUE나 1, 생략이면 비슷한 값</b>을 찾고, 이때 첫 열은 <b>오름차순 정렬</b>돼 있어야 해. 표가 가로로 생기면 <b>HLOOKUP</b>. INDEX는 <b>몇 행 몇 열</b>의 값, MATCH는 <b>몇 번째에 있는지</b> 위치를 돌려줘.',
html:`<div class="tw"><table><tr><th>함수</th><th>기능</th></tr>
<tr><td><b>VLOOKUP</b>(찾을 값, 범위, 열 번호, [방법])</td><td>범위의 <b>첫 열</b>에서 찾아 같은 <b>행</b>의 열 번호 값. 방법 <b>FALSE(0) = 정확히</b>, <b>TRUE(1)·생략 = 근사값</b>(첫 열 오름차순 정렬 필요, 찾는 값보다 작거나 같은 값 중 최댓값)</td></tr>
<tr><td><b>HLOOKUP</b>(찾을 값, 범위, 행 번호, [방법])</td><td>범위의 <b>첫 행</b>에서 찾아 같은 <b>열</b>의 행 번호 값</td></tr>
<tr><td><b>INDEX</b>(범위, 행 번호, [열 번호])</td><td>범위에서 지정한 행·열 교차 셀의 값</td></tr>
<tr><td><b>MATCH</b>(찾을 값, 범위, [유형])</td><td>범위에서 몇 번째인지 <b>위치</b>. 유형 0 = 정확히, 1·생략 = 작거나 같은 값 중 최댓값(오름차순), -1 = 크거나 같은 값 중 최솟값(내림차순)</td></tr>
<tr><td><b>CHOOSE</b>(번호, 값1, 값2, …)</td><td>번호에 해당하는 값. <code>=CHOOSE(3,"월","화","수")</code> → 수</td></tr>
<tr><td>ROW / COLUMN([셀])</td><td>행 번호 / 열 번호. <code>=COLUMN(D2)</code> → 4</td></tr>
<tr><td>ROWS / COLUMNS(범위)</td><td>범위의 행 개수 / 열 개수. <code>=ROWS(A1:C5)</code> → 5</td></tr></table></div>
<ul><li>단골 조합: <code>=INDEX(C2:C10,MATCH("홍길동",A2:A10,0))</code> → 이름으로 행 위치를 찾아 그 행의 값.</li><li>주민번호 성별: <code>=CHOOSE(MID(B2,8,1),"남","여","남","여")</code> → 8번째 글자가 1·3이면 남, 2·4면 여.</li></ul>`},
{h:'데이터베이스 함수',say:'D로 시작하는 함수들이야. 인수는 항상 세 개. <b>데이터베이스 전체 범위, 계산할 필드, 조건 범위</b>. 데이터베이스 범위에는 <b>필드명, 즉 제목 행까지 포함</b>해야 해. 필드는 열 번호나 필드명으로 쓰고. 조건 범위는 <b>필드명과 조건을 위아래로</b> 적어 둔 표야. DCOUNT는 숫자 셀만, DCOUNTA는 비어 있지 않은 셀을 세.',
html:`<p>형식: <mark>D함수(데이터베이스 범위, 필드, 조건 범위)</mark></p><div class="tw"><table><tr><th>함수</th><th>조건에 맞는 레코드의</th></tr><tr><td>DSUM</td><td>합계</td></tr><tr><td>DAVERAGE</td><td>평균</td></tr><tr><td>DCOUNT</td><td><b>숫자</b> 셀 개수</td></tr><tr><td>DCOUNTA</td><td><b>비어 있지 않은</b> 셀 개수</td></tr><tr><td>DMAX / DMIN</td><td>최댓값 / 최솟값</td></tr></table></div>
<ul><li>데이터베이스 범위: <b>필드명(머리글) 포함</b> 전체 표. 예) A1:C10</li><li>필드: 열 번호(3) 또는 필드명("가격") 또는 필드명이 든 셀(C1).</li><li>조건 범위: 필드명 + 조건. 같은 행 = AND, 다른 행 = OR (고급 필터와 같은 규칙).</li></ul>
<p>아래 실험실 표에서 E1:E2가 조건 범위(가격 &gt;=20000)야.</p>`,w:'fn2'}
],
keys:['<b>MID(문자열, 시작, 개수)</b> / LEN 공백 포함 / <b>TRIM</b> 앞뒤 공백 제거·사이는 1칸','<b>FIND</b> 대소문자 구분·와일드카드 X / <b>SEARCH</b> 구분 X·와일드카드 O','<b>DAYS(끝, 시작)</b> / <b>EDATE</b> n개월 뒤 같은 날 / <b>EOMONTH</b> n개월 뒤 말일 / NOW = 날짜+시간','<b>WEEKDAY</b> 유형 1·생략 일=1 / 유형 2 월=1','<b>IFS</b> 처음 참인 값 · <b>SWITCH</b> 일치하는 값 · <b>IFERROR</b> 오류 대체','<b>VLOOKUP(값, 범위, 열 번호, FALSE)</b> 정확히 / TRUE·생략 = 근사값(오름차순 정렬)','<b>INDEX(범위, 행, 열)</b> 값 / <b>MATCH(값, 범위, 0)</b> 위치 / <b>CHOOSE(번호, 값1, 값2…)</b>','<b>D함수(DB 범위(필드명 포함), 필드, 조건 범위)</b> / DCOUNT 숫자 · DCOUNTA 비어 있지 않음'],
qs:[
['=MID("ABCDEFG",3,2)의 결과는?',['AB','CD','BC','DE'],1,'3번째 글자부터 2글자: C, D.'],
['=LEFT("컴퓨터활용능력",3)&RIGHT("컴퓨터활용능력",2)의 결과는?',['컴퓨터능력','컴퓨터활용','활용능력','컴퓨능력'],0,'"컴퓨터" & "능력".'],
['=LEN("Excel 2021")의 결과는?',['9','10','8','11'],1,'공백도 한 글자: E,x,c,e,l,공백,2,0,2,1 = 10.'],
['FIND 함수와 SEARCH 함수에 대한 설명으로 옳은 것은?',['FIND는 대소문자를 구분하지 않는다','SEARCH는 와일드카드 문자를 사용할 수 있다','FIND는 와일드카드 문자를 사용할 수 있다','두 함수 모두 찾은 문자열 자체를 반환한다'],1,'SEARCH = 대소문자 구분 X, 와일드카드 O. FIND = 구분 O, 와일드카드 X. 둘 다 위치(숫자)를 반환.'],
['=TRIM("   컴활   2급   ")의 결과는?',['컴활2급','컴활 2급','컴활   2급','   컴활 2급'],1,'앞뒤 공백 제거, 단어 사이 공백은 하나만.'],
['=DAYS("2027-12-25","2027-12-01")의 결과는?',['24','-24','25','23'],0,'DAYS(끝 날짜, 시작 날짜) = 24.'],
['=EOMONTH("2027-02-10",0)의 결과로 표시되는 날짜(날짜 서식 지정 시)는?',['2027-02-10','2027-02-28','2027-03-31','2027-01-31'],1,'0개월 = 같은 달의 마지막 날.'],
['=EDATE("2027-01-15",3)의 결과로 표시되는 날짜(날짜 서식 지정 시)는?',['2027-04-15','2027-01-18','2027-04-30','2027-03-15'],0,'3개월 뒤의 같은 날.'],
['2027년 1월 3일은 일요일이다. =WEEKDAY("2027-01-03",2)의 결과는?',['1','7','0','6'],1,'유형 2: 월요일=1 … 일요일=7.'],
['현재 날짜와 시간을 함께 표시하는 함수는?',['TODAY()','NOW()','TIME()','DATE()'],1,'NOW = 날짜 + 시간, TODAY = 날짜만.'],
['B2에 75, C2에 55가 입력되어 있을 때 =IF(AND(B2>=60,C2>=60),"합격","불합격")의 결과는?',['합격','불합격','TRUE','FALSE'],1,'C2가 60 미만이라 AND가 FALSE → 불합격.'],
['=SWITCH(3,1,"하",2,"중",3,"상","없음")의 결과는?',['하','중','상','없음'],2,'3과 일치하는 값 → "상".'],
['=CHOOSE(MID("990101-2345678",8,1),"남","여","남","여")의 결과는?',['남','여','2','#VALUE!'],1,'8번째 글자 "2" → 두 번째 값 "여".'],
['VLOOKUP 함수에서 찾을 값과 정확히 일치하는 값을 찾으려면 네 번째 인수로 무엇을 지정하는가?',['TRUE','1','FALSE','생략'],2,'FALSE(0) = 정확히 일치. TRUE·생략은 근사값.'],
['VLOOKUP의 네 번째 인수를 TRUE로 지정하거나 생략할 때의 조건으로 옳은 것은?',['범위의 첫 열이 오름차순으로 정렬되어 있어야 한다','범위의 첫 열이 내림차순으로 정렬되어 있어야 한다','범위의 첫 행이 정렬되어 있어야 한다','정렬 여부와 관계없이 정확한 값을 찾는다'],0,'근사값 검색은 첫 열 오름차순 정렬이 필요.'],
['=INDEX(A1:C3,2,3)이 반환하는 셀은?',['B3','C2','B2','C3'],1,'범위 A1:C3의 2행 3열 = C2.'],
['=MATCH(30,{10,20,30,40},0)의 결과는?',['30','3','4','2'],1,'30은 세 번째 → 3 (위치 반환).'],
['=ROWS(A1:C5)+COLUMNS(A1:C5)의 결과는?',['8','15','5','3'],0,'행 5개 + 열 3개 = 8.'],
['데이터베이스 함수의 인수 구성으로 옳은 것은?',['(조건 범위, 필드, 데이터베이스 범위)','(데이터베이스 범위, 필드, 조건 범위)','(필드, 데이터베이스 범위, 조건 범위)','(데이터베이스 범위, 조건 범위, 필드)'],1,'D함수(DB 범위, 필드, 조건).'],
['다음 표에서 =DSUM(A1:C5,3,E1:E2)의 결과는?',['130','200','70','150'],0,'부서가 영업인 행의 실적: 50 + 80 = 130.','  A    B    C        E\n1 이름 부서 실적     부서\n2 김   영업  50      영업\n3 이   기획  70\n4 박   영업  80\n5 최   기획  ']
]});
