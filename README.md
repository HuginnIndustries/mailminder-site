# mailminder-site

Source for the [MailMinder](https://github.com/HuginnIndustries/MailMinder) website, published at
**https://huginnindustries.github.io/mailminder-site/**.

It is a single static page (Next.js 15 static export, Tailwind CSS), deployed to GitHub Pages by
`.github/workflows/pages.yml` on every push to `main`.

## Develop

```sh
pnpm install
pnpm dev        # http://localhost:3000/mailminder-site/
pnpm build      # static site in out/
```

The page content lives in `app/page.tsx`. It started as a copy of the landing page in the MailMinder
repository (`apps/web/app/page.tsx`), with the in-app links replaced by links to the GitHub repository.

## Authorship

MailMinder was designed, specified, and reviewed by James Sesler, who also owns its testing and
releases. AI coding agents wrote much of the implementation, working from written specs under a
review protocol; see [`roadmap/`](https://github.com/HuginnIndustries/MailMinder/tree/main/roadmap)
in the MailMinder repository. This site was likewise built by an AI coding agent at his direction.

## License

Apache-2.0, see [LICENSE](LICENSE).
