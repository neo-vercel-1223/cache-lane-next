import { cookies } from 'next/headers';
import { Suspense } from 'react';
async function Dyn() {
  const c = await cookies();
  return (<div id="dyn">cookie:{c.get('u')?.value ?? 'none'} ts:{Date.now()}</div>);
}
export default function Ppr() {
  return (<div>ppr-shell:{Math.random()}<Suspense fallback={<div>loading</div>}><Dyn/></Suspense></div>);
}
