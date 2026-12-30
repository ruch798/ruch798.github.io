const medals = [
  { slug: 'bms-molecular-translation', title: 'Bristol-Myers Squibb – Molecular Translation', result: 'Gold · 10th place' },
  { slug: 'shopee-product-matching', title: 'Shopee – Price Match Guarantee', result: 'Silver · 73rd place' },
  { slug: 'stanford-covid-vaccine', title: 'OpenVaccine: COVID-19 mRNA Vaccine Degradation Prediction', result: 'Bronze · 84th place' },
  { slug: 'commonlitreadabilityprize', title: 'CommonLit Readability Prize', result: 'Bronze · 246th place' },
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

export default function Projects() {
  return (
    <section id="projects" className="sec route">
      <div className="wrap">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 className="heading-lg">Projects & Publications</h2>
          <p className="body-md" style={{ maxWidth: 600, margin: '0 auto' }}>
            I contribute to the data science community through open-source work, research publications, and technical reviews. My Kaggle profile is where it all started, and my GitHub is where I keep building.
          </p>
        </div>

        <h3>Projects</h3>
        <div className="profile-tiles">
          <a className="profile-tile" href="https://www.kaggle.com/ruchi798" target="_blank" rel="noopener noreferrer">
            <img src="/assets/img/kaggle profile.jpg" alt="Kaggle" className="profile-tile-img" loading="lazy" />
            <div className="profile-tile-info">
              <h4>Kaggle</h4>
              <span>@ruchi798</span>
              <p className="profile-tile-desc">Youngest Triple Grandmaster across Notebooks, Datasets, and Discussion categories. Ranked #3 globally in Datasets among 31M+ users with 12 gold medals and 17 silver medals across 51 datasets.</p>
              <div className="profile-tile-stats">
                <span><strong>#3</strong> Datasets</span>
                <span><strong>3x</strong> GM</span>
                <span><strong>12</strong> Golds</span>
              </div>
            </div>
          </a>
          <a className="profile-tile" href="https://github.com/ruch798" target="_blank" rel="noopener noreferrer">
            <img src="/assets/img/github.png" alt="GitHub" className="profile-tile-img" loading="lazy" />
            <div className="profile-tile-info">
              <h4>GitHub</h4>
              <span>@ruch798</span>
              <p className="profile-tile-desc">50+ repositories spanning data science, NLP, computer vision, and data visualization. Active contributor since 2018, with projects used in Kaggle competitions and university coursework.</p>
              <div className="profile-tile-stats">
                <span><strong>1.1K</strong> Followers</span>
                <span><strong>50+</strong> Repos</span>
              </div>
            </div>
          </a>
        </div>

        <h3 id="kaggle-medals">Kaggle Competition Medals</h3>
        <div className="medal-grid">
          {medals.map(({ slug, title, result }) => (
            <a className="medal-card" key={slug} target="_blank" rel="noopener noreferrer"
              href={`https://www.kaggle.com/certification/competitions/ruchi798/${slug}`}>
              <img src={`/assets/img/kaggle-medals/${slug}.png`} alt="" width="4800" height="2960" loading="lazy" />
              <strong>{result}<span aria-hidden="true">↗</span></strong>
              <h4>{title}</h4>
            </a>
          ))}
        </div>

        <h3>Technical Writing</h3>
        <div className="writing-grid">
          {posts.map(post => (
            <a className="writing-post" key={post.link} href={post.link} target="_blank" rel="noopener noreferrer">
              <div className="writing-byline">
                <img src={post.img} alt="" />
                <span>AWS Machine Learning Blog</span>
                <span aria-hidden="true">↗</span>
              </div>
              <h4>{post.title}</h4>
              <span className="writing-company">{post.source}</span>
            </a>
          ))}
        </div>

        <h3>Research</h3>
        <div className="profile-tiles research-grid">
          <a className="profile-tile" href="https://arxiv.org/pdf/2511.02055" target="_blank" rel="noopener noreferrer">
            <img src="/assets/img/Extras/arxiv-2511.png" alt="" className="profile-tile-img" loading="lazy" />
            <div className="profile-tile-info">
              <h4>Systems Research Paper</h4>
              <span>arXiv (OpenMined &amp; NYU), November 2025</span>
              <p className="profile-tile-desc"><em>Private Map-Secure Reduce: Infrastructure for Efficient AI Data Markets.</em> Co-authored with OpenMined and NYU researchers to formalize a decentralized, cryptographically enforced framework for AI data markets—validated across 80M+ LinkedIn and Dailymotion audit records and collaborative LLM ensembling.</p>
            </div>
          </a>
          <a className="profile-tile" href="https://www.christchurchcall.org/content/files/2024/11/Christchurch-Call-AI-Transparency-in-Practice-Report-October-2024-1.pdf" target="_blank" rel="noopener noreferrer">
            <img src="/assets/img/Extras/christchurch.png" alt="Technical Report" className="profile-tile-img" loading="lazy" />
            <div className="profile-tile-info">
              <h4>Technical Report</h4>
              <span>Christchurch Call, October 2024</span>
              <p className="profile-tile-desc">AI Transparency in Practice report. Part of the Christchurch Call Initiative on Algorithmic Outcomes (CCIAO) with OpenMined, Microsoft, LinkedIn, and Dailymotion. Used privacy-enhancing technologies to enable independent auditing of social media recommendation algorithms.</p>
            </div>
          </a>
          <a className="profile-tile" href="http://www.ijirset.com/upload/2020/june/115_4_Source.PDF" target="_blank" rel="noopener noreferrer">
            <img src="/assets/img/Extras/ijirset.jpg" alt="Research Paper" className="profile-tile-img" loading="lazy" />
            <div className="profile-tile-info">
              <h4>Research Paper</h4>
              <span>IJIRSET, June 2020</span>
              <p className="profile-tile-desc">Published during undergrad at K.J. Somaiya College of Engineering. Focused on applying machine learning techniques to real-world engineering problems.</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}
