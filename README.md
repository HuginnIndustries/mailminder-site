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

## License

Apache-2.0, see [LICENSE](LICENSE).
