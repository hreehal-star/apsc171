import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'APSC 171',
  description: 'Course notes, solutions, and resources',

  // Required for GitHub Pages when deploying to a project site
  // (https://<user>.github.io/<repo>/) — must match the repo name exactly.
  // Set to '/' if this becomes a user/org site (https://<user>.github.io/).
  base: '/apsc171/',

  // Enables $...$ / $$...$$ rendering via built-in MathJax support.
  markdown: {
    math: true,
  },

  themeConfig: {
    nav: [
      { text: 'home', link: '/' },
      { text: 'notes', link: '/notes/' },
      { text: 'tutorials', link: '/solutions/' },
      { text: 'course resources', link: '/resources/' },
    ],

    sidebar: {
      '/notes/': [
        {
          text: 'notes',
          items: [
            { text: 'Week 1 - Derivatives and Vectors', link: '/notes/week-01.md' },
            { text: 'Week 2 - Vector-Valued Functions', link: '/notes/week-02.md' },
            { text: 'Week 3 - Velocity & Acceleration with Vector-Valued Functions', link: '/notes/week-03.md' },
            { text: 'Week 4 - Inverse Trigonometric Functions', link: '/notes/week-04.md' },
            { text: 'Week 5 - Implicit Derivatives, Related Rates and Optimization', link: '/notes/week-05.md' },
            { text: 'Week 6 - Defining and Estimating Integrals as Areas', link: '/notes/week-06.md' },
            { text: 'Week 7 - The Fundamental Theorem of Calculus', link: '/notes/week-07.md' },
            { text: 'Week 8 - Integration by Parts and Substitution', link: '/notes/week-08.md' },
            { text: 'Week 9 - Integrals for Volume and Work; Partial Fractions', link: '/notes/week-09.md' },
            { text: 'Week 10 - Differential Equations and Complex Numbers', link: '/notes/week-10.md' },
            { text: 'Week 11 - Complex Exponentials and Spring/Mass Systems', link: '/notes/week-11.md' },
          ],
        },
      ],

      '/tutorials/': [
        {
          text: 'tutorials',
          items: [
            { text: 'Week 1 Tutorial', link: '/solutions/unit-01-limits-solutions' },
            { text: 'Week 2 Tutorial', link: '/solutions/unit-02-derivatives-solutions' },
          ],
        },
      ],

      '/resources/': [
        {
          // text: Course Resources, 
          items: [
          ],
        },
      ],
    },

    socialLinks: [],
  },
})
