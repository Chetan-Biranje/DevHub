import { config, session } from '@devhub/auth';
import { Connect } from '../views';

export const metadata = { title: 'Settings' };

export default async function Settings() {
  const [account, settings] = [await session(), config()];
  return <section className="stack"><h1>Settings</h1>
    <div className="panel"><h2>GitHub connection</h2>
      {account ? <><p>Signed in as @{account.user.login}.</p><form className="actions" method="post" action="/api/auth/logout"><button className="button">Sign out</button></form></>
      : settings ? <div className="actions"><Connect/></div>
      : <p>GitHub OAuth isn’t configured on this server. Register an OAuth application and configure the values in the installation guide.</p>}
    </div>
  </section>;
}
