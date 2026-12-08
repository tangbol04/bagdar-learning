# Бағдар · Ақпараттық жүйелер

Қазақ тіліндегі ақпараттық жүйелер оқу платформасы. [Ашық нұсқаны көру](https://bagdar-learning-next.qz-lab.workers.dev/).

## Мүмкіндіктер

- **Студент:** электрондық поштамен тіркелу немесе Google арқылы кіру, оқу бағытын таңдау, материал оқу, тапсырма орындау және емтихан нәтижесін көру.
- **Оқытушы:** өзіне тіркелген студенттердің нәтижелерін көру, тапсырма мен мерзім белгілеу, C++ жұмысын бағалау, жабық тест сұрақтарын құрастыру.
- **Әкімші:** аккаунттар тізімін көру, студентті оқытушы ету немесе оқытушыны студент рөліне қайтару. Рөл өзгергенде бұрынғы бағалар мен тапсырмалар жойылмайды.
- **Оқу картасы:** 12 сабақ, 24 оқу нүктесі, бейне, анықтамалық және кітаптарға 72 сілтеме. Сайтта уақыт шектеуі бар емтихандар бар.
- C++ жаттығулары шектеулі оқыту тексергішін қолданады; бұл толық компилятор емес. Apple арқылы кіру және құпиясөзді қалпына келтіру ашық нұсқада іске қосылмаған.

### Емтихан және кіру қойындылары

Тіркелген студент емтиханда қалған уақытты көреді. Таңдалған жауаптар осы браузер қойындысында уақытша сақталады және сол емтиханды жаңартқанда қалпына келеді. Жауапты уақыт біткенге дейін қолмен жіберу қажет. Басқа құрылғыға жауап нобайы көшірілмейді.

Нақты әкімші кабинетінде бір браузерде бірнеше аккаунтқа қатар кіру үшін бөлек қойынды ашуға болады. Бұл басқару студенттер мен оқытушыларға көрсетілмейді.

## Run locally

Use Node.js 22.13 or newer. There are no npm dependencies for local development.

```sh
npm test
npm run dev
```

Open `http://127.0.0.1:5173`. Local mode uses demo accounts and an independent SQLite database; it does not need live credentials.

## Deploy your own instance

The production stack is Cloudflare Workers, Cloudflare D1 and Supabase Auth. Use a new database and Worker under your own account. The repository has no database backups or live installation settings.

1. Run `npm run build`. Copy `wrangler.example.json` to the ignored `wrangler.json` and fill in your own Worker name, app origin and D1 details. Apply the schema with `npx wrangler d1 migrations apply DB --remote` and use `npx wrangler deploy` to publish your Worker.
2. Set up your own Supabase Auth project; use its publishable key, **not** a service-role key. Set the HTTPS Site URL and allow its `/auth/confirm` and `/auth/callback` redirects. Configure a mail provider and confirmation URL using `{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}`. Set `BAGDAR_PAUSE_EMAIL_REGISTRATION` to `false` after testing the email flow.
3. Store `BAGDAR_ADMIN_EMAIL` as a Worker secret. Only the first verified user with the designated address can bootstrap the administrator role. Register and verify that account before letting others register.
4. If using Google sign-in, configure the provider in Supabase and then set `ENABLE_GOOGLE` to `true`. Never commit OAuth secrets, mail credentials or student data. Review the privacy and terms text before inviting users.
