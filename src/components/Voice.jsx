const articles = [
  {
    title: 'Claim: AI May Peak In The Next Three Years',
    source: 'Forbes (Innovation) · Joe McKendrick · Expert commentary',
    date: 'December 27, 2026',
    link: 'https://www.forbes.com/sites/joemckendrick/2026/12/27/claim-ai-may-peak-in-the-next-three-years/',
    img: '/assets/img/articles/forbes.webp',
    syndication: [
      ['Yahoo Tech', 'https://tech.yahoo.com/ai/articles/claim-ai-may-peak-next-162708827.html'],
      ['The Business Investor', 'https://thebusinessinvestor.co.uk/artificial-intelligence/claim-ai-may-peak-in-the-next-three-years/'],
    ],
  },
  { title: 'Kaggle Grandmasters Unveil Winning Strategies', source: 'NVIDIA Developer Blog', date: '2024', link: 'https://developer.nvidia.com/blog/kaggle-grandmasters-unveil-winning-strategies-for-data-science-superpowers/', img: '/assets/img/Certi/nvidia.png' },
  { title: 'Journey from Triple Kaggle Grandmaster to Lead Data Scientist', source: 'Analytics Vidhya', date: 'Mar 2024', link: 'https://www.analyticsvidhya.com/blog/2024/03/ruchi-bhatia/', img: '/assets/img/Interviews/analytics_vidhya.jpg' },
  { title: 'Triple Grandmaster Journey on Kaggle', source: 'Analytics Vidhya', date: 'Dec 2022', link: 'https://www.analyticsvidhya.com/blog/2022/12/interview-excerpts-with-kaggle-datasets-grandmaster-ruchi-bhatia-a-sneak-peek-into-her-triple-grandmaster-journey-on-kaggle/', img: '/assets/img/Interviews/analytics_vidhya.jpg' },
  { title: 'Measuring Social: CMU Feature', source: 'Carnegie Mellon University', date: 'Nov 2022', link: 'https://www.cmu.edu/news/stories/archives/2022/november/measuring-social.html', img: '/assets/img/Work Experience/cmu.png' },
  { title: 'Interview in The Kaggle Book', source: 'Packt Publishing', date: 'May 2022', link: 'https://www.amazon.com/Data-Analysis-Machine-Learning-Kaggle/dp/1801817472', img: '/assets/img/Interviews/KaggleBook.png' },
  { title: 'HP Z by HP Case Study', source: 'HP', date: 'Feb 2022', link: 'https://h20195.www2.hp.com/v2/getpdf.aspx/4AA8-0304ENW.pdf', img: '/assets/img/Work Experience/hp.png' },
  { title: '2x Kaggle Grandmaster Interview', source: 'Analytics India Magazine', date: 'Feb 2022', link: 'https://analyticsindiamag.com/ai-features/interview-with-2x-kaggle-grandmaster-ruchi-bhatia', img: '/assets/img/Interviews/aim.png' },
  { title: 'Exclusive Interview with Kaggle Datasets Grandmaster (#Rank 5)', source: 'Analytics Vidhya', date: 'Feb 2021', link: 'https://www.analyticsvidhya.com/blog/2021/02/kaggle-grandmaster-series-exclusive-interview-with-kaggle-datasets-grandmaster-ruchi-bhatiarank-5/', img: '/assets/img/Interviews/analytics_vidhya.jpg' },
  { title: 'Technical Reviewer: Generative AI with LangChain', source: 'Packt Publishing', date: '2024', link: 'https://www.amazon.com/Generative-AI-LangChain-language-ChatGPT/dp/1835083463', img: '/assets/img/Extras/langchain_book.svg' },
  { title: 'Women Leading the Way', source: 'Women Lead', date: '2026 Digital Magazine', img: '/assets/img/articles/women-lead.webp', link: 'https://womenlead.co.uk/wltwdigitalmagazine2026' },
  {
    title: 'AI Doom or AI Abundance? Two Tech Insiders on How to Tell Evidence From Hype',
    source: 'Invezz · Expert commentary', date: 'October 24, 2026', img: '/assets/img/articles/invezz.svg',
    link: 'https://invezz.com/news/2026/10/24/ai-doom-or-ai-abundance-two-tech-insiders-on-how-to-tell-evidence-from-hype/',
  },
]

const posts = [
  {
    title: 'How Capital One associates built agentic AI skills in the AWS AI League',
    source: 'Capital One',
    img: '/assets/img/Work Experience/aws.png',
    link: 'https://aws.amazon.com/blogs/machine-learning/how-capital-one-associates-built-agentic-ai-skills-in-the-aws-ai-league/',
  },
  {
    title: 'From learning to leaderboard: How Cisco upskilled 1,200 engineers in agentic AI with AWS AI League',
    source: 'Cisco',
    img: '/assets/img/Work Experience/aws.png',
    link: 'https://aws.amazon.com/blogs/machine-learning/from-learning-to-leaderboard-how-cisco-upskilled-1200-engineers-in-agentic-ai-with-aws-ai-league/',
  },
  {
    title: 'From theory to delivery: How Atos upskilled 400 engineers in agentic AI',
    source: 'Atos',
    img: '/assets/img/Work Experience/aws.png',
    link: 'https://aws.amazon.com/blogs/machine-learning/from-theory-to-delivery-how-atos-upskilled-400-engineers-in-agentic-ai/',
  },
]

function PublicationList({ title, items }) {
  return (
    <div className="split-layout">
      <div className="split-text">
        <h2 className="heading-lg">{title}</h2>
      </div>
      <div className="split-content">
        <div className="voice-list">
          {items.map(a => (
            <div key={a.link}>
              <a className="voice-row" href={a.link} target="_blank" rel="noopener noreferrer">
                <div className="voice-row-logo" aria-hidden="true">
                  <img src={a.img} alt="" />
                </div>
                <div className="voice-row-main">
                  <h4>{a.title}</h4>
                  <span>{[a.source, a.date].filter(Boolean).join(' · ')}</span>
                </div>
                <span className="voice-row-arrow">↗</span>
              </a>
              {a.syndication && (
                <p className="syndication">
                  Syndicated to {a.syndication.map(([name, url], i) => (
                    <span key={url}>{i > 0 && ' and '}<a href={url} target="_blank" rel="noopener noreferrer">{name} ↗</a></span>
                  ))}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Voice() {
  return (
    <section id="voice" className="sec sec-cream route">
      <div className="wrap">
        <PublicationList title="Media & Press" items={articles} />
        <PublicationList title="AWS Machine Learning Blogs" items={posts} />
      </div>
    </section>
  )
}
