export async function getServerSideProps({ req }) {
  return { props: { cookie: req.headers.cookie || null, ts: Date.now(), rand: Math.random() } };
}
export default function Ssr({ cookie, ts, rand }) { return (<div>ssr cookie:{String(cookie)} ts:{ts} rand:{rand}</div>); }
