import Footer from './Footer'

// Shown while the e-book is revised. Old PDF links redirect here.
export default function ScammerMind() {
  return (
    <>
      <main style={styles.main}>
        <a href="/" style={styles.home}>VerifyAI</a>
        <h1 style={styles.title}>這份電子書正在更新</h1>
        <p>我們正在修訂內容，暫時停止下載與寄送。</p>
        <p>想先了解常見的詐騙手法，可以看<a href="/blog/zh/daily/">每日防詐文章</a>。</p>
      </main>
      <Footer />
    </>
  )
}

const styles = {
  main: {
    maxWidth: 760,
    minHeight: '50vh',
    margin: '0 auto',
    padding: '40px 20px 80px',
    fontSize: 18,
    lineHeight: 1.7,
    color: '#222',
  },
  home: { fontSize: 20, fontWeight: 600, color: '#23705F', textDecoration: 'none' },
  title: { fontSize: 32, lineHeight: 1.3, margin: '48px 0 16px', color: '#111' },
}
