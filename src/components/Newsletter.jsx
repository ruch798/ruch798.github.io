import { useState, useEffect } from 'react'

const FEED_URL = 'https://api.rss2json.com/v1/api.json?rss_url=https%3A%2F%2Ftechbyruchi.substack.com%2Ffeed'

const fallbackPosts = [
  {
    "title": "So, You Want a New Job in 2027?",
    "link": "https://techbyruchi.substack.com/p/so-you-want-a-new-job-in-2027",
    "pubDate": "2026-12-28 08:09:39"
  },
  {
    "title": "Build Your AI Job Hunt System for March 2027",
    "link": "https://techbyruchi.substack.com/p/build-your-ai-job-hunt-system-for",
    "pubDate": "2026-12-19 08:48:40"
  },
  {
    "title": "Your 2027 AI Agent Engineering Playbook",
    "link": "https://techbyruchi.substack.com/p/your-2027-ai-agent-engineering-playbook",
    "pubDate": "2026-12-11 04:22:15"
  }
]

function parsePosts(items) {
  return items.filter(item => item?.title && item.link?.startsWith('https://techbyruchi.substack.com/p/'))
    .slice(0, 3).map(item => ({
      title: item.title,
      link: item.link,
      image: item.enclosure?.link || item.content?.match(/<img[^>]+src="([^"]+)"/)?.[1],
      date: new Date(item.pubDate.slice(0, 10)).toLocaleDateString('en-US', {
        month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
      }),
    }))
}

export default function Newsletter() {
  const [posts, setPosts] = useState(() => parsePosts(fallbackPosts))

  useEffect(() => {
    const controller = new AbortController()
    fetch(FEED_URL, { signal: controller.signal })
      .then(res => res.ok ? res.json() : null)
      .then(data => {
        if (!Array.isArray(data?.items)) return
        const live = parsePosts(data.items)
        if (live.length && !controller.signal.aborted) setPosts(live)
      })
      .catch(() => { /* Keep the bundled posts when the feed is unavailable. */ })
    return () => controller.abort()
  }, [])

  return (
    <section className="sec sec-cream route" id="newsletter">
      <div className="wrap">
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          <h2 className="heading-lg">Newsletter</h2>
          <p className="body-md" style={{ maxWidth: 550, margin: '0 auto' }}>
            I write about AI careers, data science, and lessons from building products. Subscribe on Substack.
          </p>
        </div>
        <div className="newsletter-grid">
          {posts.map((post) => (
            <a className="newsletter-card" href={post.link} target="_blank" rel="noopener noreferrer" key={post.link}>
              {post.image && (
                <div className="newsletter-card-img">
                  <img src={post.image} alt="" loading="lazy" onError={() =>
                    setPosts(current => current.map(item => item === post ? { ...item, image: null } : item))
                  } />
                </div>
              )}
              <div className="newsletter-card-body">
                <h4>{post.title}</h4>
                <span>{post.date}</span>
              </div>
            </a>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <a className="btn-outline" href="https://techbyruchi.substack.com" target="_blank" rel="noopener noreferrer">
            Subscribe on Substack ↗
          </a>
        </div>
      </div>
    </section>
  )
}
