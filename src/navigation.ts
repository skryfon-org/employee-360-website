import { getPermalink } from './utils/permalinks';

const repositoryUrl = 'https://github.com/skryfon-org/employee-360';
const repositoryReadmeUrl = `${repositoryUrl}/blob/main/README.md`;

export const headerData = {
  links: [
    { text: 'Features', href: getPermalink('/#features') },
    { text: 'Product', href: getPermalink('/#product') },
    { text: 'FAQ', href: getPermalink('/#faqs') },
    { text: 'Docs', href: getPermalink('/docs/introduction') },
    { text: 'About', href: getPermalink('/about') },
  ],
  actions: [{ variant: 'primary' as const, text: 'Explore GitHub', href: repositoryReadmeUrl, target: '_blank' }],
};

export const footerData = {
  links: [
    {
      title: 'Explore',
      links: [
        { text: 'Features', href: getPermalink('/#features') },
        { text: 'Product', href: getPermalink('/#product') },
        { text: 'FAQ', href: getPermalink('/#faqs') },
        { text: 'Docs', href: getPermalink('/docs/introduction') },
        { text: 'About', href: getPermalink('/about') },
      ],
    },
    {
      title: 'Project',
      links: [
        { text: 'Changelog', href: getPermalink('/changelog') },
        { text: 'Contributing', href: getPermalink('/contributing') },
        { text: 'Get Started', href: repositoryReadmeUrl },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [{ ariaLabel: 'Employee360 on GitHub', icon: 'tabler:brand-github', href: repositoryUrl }],
  footNote: 'Employee360 · Product version: v0.1.1',
};
