export async function getStaticProps() { return { props: { ts: Date.now(), rand: Math.random() }, revalidate: 60 }; }
export default function St({ ts, rand }) { return (<div>static ts:{ts} rand:{rand}</div>); }
