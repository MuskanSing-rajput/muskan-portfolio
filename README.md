# Portfolio

    npm install
    npm run dev

Contact form: copy `.env.example` to `.env.local` and add a key from resend.com (set the same variables on your host). The test sender only delivers to your own Resend account email; verify a domain for another sender.

- Photo: add it to `public/images` and set `photo` in `data/profile.ts`.
- GitHub and LinkedIn: set them in the same file.
- Screenshots: replace the `.shot` block in `components/Portfolio.tsx`.
