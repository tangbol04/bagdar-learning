export const pointKinds=['video','wiki','book'];
const res=(title,url)=>({title,url});
const wiki=(title,slug)=>res(title,'https://en.wikipedia.org/wiki/'+slug);
const vid=(title,id)=>res(title,'https://www.youtube.com/watch?v='+id);
const reqBook=res('SWEBOK · Software Requirements','https://swebokwiki.org/Chapter_1%3A_Software_Requirements');
const umlBook=res('OMG UML 2.5.1 · ресми спецификация','https://www.omg.org/spec/UML/');
const keyBook=res('PostgreSQL · Foreign Keys','https://www.postgresql.org/docs/current/tutorial-fk.html');
const manyBook=res('PostgreSQL · Foreign Keys және аралық кесте','https://www.postgresql.org/docs/current/ddl-constraints.html#DDL-CONSTRAINTS-FK');
const httpBook=res('Eloquent JavaScript · HTTP and Forms','https://eloquentjavascript.net/18_http.html');
const dbVideo=res('Harvard CS50 SQL · Relating бейнедәрісі','https://cs50.harvard.edu/sql/weeks/1/');
const httpVideo=res('Harvard CS50 · HTTP бейнесабағы','https://cs50.harvard.edu/x/shorts/http/');
const point=(id,title,summary,example,prompt,video,wiki,book)=>({id,title,summary,example,prompt,resources:{video,wiki,book}});

export const studyPoints={
 req:[
 point('req-kinds','Функция және сапа талабы','Функционалдық талап жүйенің не істейтінін айтады. Сапа талабы оның қаншалықты жылдам, сенімді немесе қолжетімді болу керегін көрсетеді.','«Студент бағаны көреді» — функция. «Баға беті екі секунд ішінде ашылады» — өлшенетін сапа талабы.','Бағдар жүйесі үшін бір функция және бір өлшенетін сапа талабын жазыңыз.',
 vid('Georgia Tech · Functional and Nonfunctional Requirements','zCX-N1H8Vps'),wiki('Functional requirement','Functional_requirement'),reqBook),
 point('req-accept','Қабылдау шарты','Қабылдау шарты жұмыстың дайын екенін нақты тексеруге көмектеседі. Алғышартты, пайдаланушы әрекетін және күтілетін нәтижені бөлек жазыңыз.','Берілгені: студент кірді. Әрекет: өз емтиханын ашады. Нәтиже: балл мен пікір көрінеді.','Студент басқа адамның нәтижесін ашуға тырысатын жағдайға қабылдау шартын жазыңыз.',
 res('Everyday Design · Acceptance Criteria Examples and Explanation','https://www.everyday.design/video/acceptance-criteria-examples-and-explanation'),wiki('Acceptance testing','Acceptance_testing'),res('Atlassian · Acceptance Criteria нұсқаулығы','https://www.atlassian.com/work-management/project-management/acceptance-criteria'))],
 uml:[
 point('uml-use','Қолдану жағдайы: актер мен мақсат','Актер — жүйемен әрекеттесетін рөл. Қолдану жағдайы актер жүйеде орындайтын мағыналы әрекетті көрсетеді.','Актер: студент. Қолдану жағдайы: емтихан тапсыру. «Баға қою» — оқытушының бөлек әрекеті.','Оқу жүйесіне студент, оқытушы және әкімші үшін бір-бір қолдану жағдайын сызыңыз.',
 vid('Lucid Software · UML Use Case Diagram Tutorial','mSyMhl0i2E4'),wiki('Use case diagram','Use_case_diagram'),umlBook),
 point('uml-seq','Реттілік: хабарлар және балама жол','Реттілік диаграммасы қатысушылар арасындағы хабарлардың тәртібін көрсетеді. Шартқа қарай тармақталатын екі жағдайды alt блогына беруге болады.','Емтихан жауабы дұрыс пішімде болса сервер оны сақтайды; пішім қате болса түсінікті хабар көрсетеді.','Студент, сайт және деректер қоры арасында жауап жіберудің сәтті және сәтсіз жолын сызыңыз.',
 vid('Lucid Software · How to Make a UML Sequence Diagram','pCK6prSq8aw'),wiki('Sequence diagram','Sequence_diagram'),umlBook)],
 model:[
 point('model-keys','Бастапқы және сыртқы кілт','Бастапқы кілт кестедегі әр жолды бірегей анықтайды. Сыртқы кілт басқа кестедегі жолға сілтеме жасайды және байланыс дұрыстығын сақтайды.','Student.id — студенттің бастапқы кілті. Attempt.student_id — сол студентке сілтейтін сыртқы кілт.','Attempt кестесіне бастапқы кілт пен екі сыртқы кілт ұсыныңыз.',
 dbVideo,wiki('Foreign key','Foreign_key'),keyBook),
 point('model-many','Көпке-көп байланыс','Көпке-көп байланыста әр жақтың бір жазбасы екінші жақтың бірнеше жазбасымен байланысады. Аралық кесте жұптарды сақтайды.','Enrollment(student_id, course_id) қандай студент қандай пәнге тіркелгенін көрсетеді. Бір жұптың қайталануына жол бермеңіз.','Оқытушы бірнеше курс жүргізе алатын жағдайда аралық кесте мен бірегей кілтті ұсыныңыз.',
 dbVideo,wiki('Many-to-many relationship','Many-to-many_(data_model)'),manyBook)],
 sql:[
 point('sql-where','SELECT және WHERE арқылы сүзу','SELECT қандай бағандарды шығаратынын, WHERE қандай жолдар қалатынын көрсетеді. AND екі шарттың да орындалуын талап етеді.','SELECT student_id, score FROM attempt WHERE score >= 70; сұрауы тек өту шегіне жеткен әрекеттерді береді.','SQL сабағында 70-тен жоғары балл жинаған студенттердің ID-ін шығаратын сұрау жазыңыз.',
 res('Harvard CS50 SQL · Querying бейнедәрісі','https://cs50.harvard.edu/sql/weeks/0/'),wiki('Select (SQL) · WHERE','Select_(SQL)#WHERE'),res('PostgreSQL · Querying a Table','https://www.postgresql.org/docs/current/tutorial-select.html')),
 point('sql-left','LEFT JOIN және COUNT','LEFT JOIN сол кестедегі жолдарды сәйкестік болмаса да сақтайды. COUNT(баған) бос мәндерді санамайды; COUNT(*) жол санайды.','Student LEFT JOIN Attempt сұрауында әрекеті жоқ студентте Attempt.id бос болады, сондықтан COUNT(Attempt.id) нәтижесі 0.','Әр студент пен оның емтихан әрекеттерінің санын, соның ішінде нөл әрекетті, шығаратын сұрау жазыңыз.',
 dbVideo,wiki('Join (SQL) · Outer join','Join_(SQL)#Outer_join'),res('PostgreSQL · Joins Between Tables','https://www.postgresql.org/docs/current/tutorial-join.html'))],
 web:[
 point('web-flow','HTTP сұрауы мен жауабы','Браузер серверге әдіс пен мекенжайды көрсетіп сұрау жібереді. Сервер жауап кодын, тақырыптарды және қажет болса мазмұнын қайтарады.','Браузер GET /lessons жібереді, сервер 200 кодымен сабақ тізімін қайтарады.','Курстың бір беті ашылғанда кім сұрау жасайды, кім жауап береді және қандай дерек қайтады?',
 httpVideo,wiki('HTTP · Message format','HTTP#Message_format'),httpBook),
 point('web-render','Интерфейс: серверде және клиентте көрсету','Сервер дайын HTML бере алады; клиент бастапқы беттен кейін дерек алып, JavaScript көмегімен интерфейстің бір бөлігін жаңарта алады.','Курс картасы бірден HTML болып ашылуы мүмкін. Жаңа баға үшін JavaScript нәтижелер тізімін бетті қайта жүктемей жаңарта алады.','Курс картасы мен шұғыл хабарлама үшін қай тәсіл ыңғайлы және неге?',
 res('Harvard CS50 Web · User Interfaces бейнедәрісі','https://cs50.harvard.edu/web/weeks/6/'),wiki('Server-side rendering','Server-side_rendering'),res('Google for Developers · Rendering for Web Apps','https://developers.google.com/solutions/content-driven/hosting/rendering'))],
 api:[
 point('api-method','GET пен POST','GET әдетте ресурсты оқуға арналған және сервер күйін өзгертпеуі тиіс. POST дерек жібереді, мысалы жаңа емтихан әрекетін тіркейді.','GET /lessons тізімді қайтарады, POST /attempts таңдалған жауаптарды қабылдайды.','Сабақ тізімін алу және емтихан жауабын жіберу үшін әдістерді таңдаңыз.',
 httpVideo,wiki('HTTP · Request methods','HTTP#Request_methods'),httpBook),
 point('api-code','Жауап кодтары: 200, 201, 403, 404','200 — сұрау сәтті; 201 — жаңа ресурс жасалды; 403 — әрекетке рұқсат жоқ; 404 — ресурс табылмады.','Жаңа әрекет сақталса 201 орынды. Студент өзіне рұқсат етілмеген әкімші әрекетін жасаса 403 орынды.','Жоқ сабақты сұрау мен сәтті баға оқу үшін қандай жауап кодтарын қолданар едіңіз?',
 vid('HTTP Status Codes Explained · REST API Tutorial','9mMDcf_W2yU'),wiki('List of HTTP status codes','List_of_HTTP_status_codes'),res('MDN · HTTP response status codes','https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status'))],
 test:[
 point('test-scope','Бірлік және интеграциялық тест','Бірлік тесті жеке функцияны, интеграциялық тест сервер, дерекқор немесе басқа бөліктердің бірге жұмысын тексереді.','calcScore функциясын жеке тексеру — бірлік тесті. Жауапты жіберіп, сақталған бағаны қайта оқу — интеграциялық тест.','Бағдардағы бір функцияға бірлік тестін және бір пайдаланушы әрекетіне интеграциялық тест ойлаңыз.',
 vid('Udacity · Unit Testing, Software Testing','cbXGbgJ2v1k'),wiki('Integration testing','Integration_testing'),res('Software Engineering at Google · Testing Overview','https://abseil.io/resources/swe-book/html/ch11.html')),
 point('test-bound','Шекаралық мәндер','Ереже ауысатын жердің дәл астын, өзін және үстін тексеріңіз. Осылайша > мен >= сияқты шекара қателері көрінеді.','Өту шегі 70 болса, 69 өтпейді, ал 70 және 71 өтеді. Кіріс 0–100 болса, -1 және 101 қабылданбауы керек.','Жас шегі 18 болғанда қандай үш мәнді тексерер едіңіз?',
 vid('Boundary Value Analysis · Software Testing Techniques','BeARZT6ns5Y'),wiki('Boundary-value analysis','Boundary-value_analysis'),res('ISTQB · Foundation Level, Test Techniques','https://www.istqb.com/certifications/ctfl/syllabus/'))],
 auth:[
 point('auth-id','Кіру және рұқсат беру','Аутентификация кім кіргенін анықтайды. Авторизация сол адамға нақты әрекетті орындауға рұқсат бар-жоғын тексереді.','Студент өз аккаунтымен кіреді. Сервер оның басқа студентке тиесілі бағаны оқуына рұқсат бермейді.','Аккаунтқа кіру және оқытушының өз тобына баға қою әрекеттерін екі ұғымға бөліңіз.',
 vid('Authentication vs Authorization','9VAenkp_AeM'),wiki('Authentication','Authentication'),res('OWASP · Авторизация нұсқаулығы','https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html')),
 point('auth-min','Ең аз рұқсат және нақты жазбаны тексеру','Әр рөлге тек міндетіне керек құқық беріледі. Рөлді тану жеткіліксіз: сервер әр сұралған жазбаның кімге тиесілі екенін де тексереді.','Оқытушы тек өзіне тіркелген студенттің тапсырмасын қарайды. «Оқытушы» рөлі басқа мұғалімнің тобын автоматты түрде ашпайды.','Студент, оқытушы және әкімші үшін оқуға және өзгертуге рұқсат берілетін деректерді тізіңіз.',
 vid('IBM Technology · RBAC vs. ABAC','rvZ35YW4t5k'),wiki('Principle of least privilege','Principle_of_least_privilege'),res('Building Secure and Reliable Systems · Design for Least Privilege','https://google.github.io/building-secure-and-reliable-systems/raw/ch05.html'))]
};
