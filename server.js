require('dotenv').config();
const express = require('express');
const { Provider } = require('oidc-provider');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const configuration = {
  clients: [{
    client_id: 'bigate_client',
    client_secret: 'rahasia_bigate_sso',
    grant_types: ['authorization_code'],
    redirect_uris: [process.env.MOODLE_REDIRECT || 'http://localhost:3000/callback'],
  }],
  async findAccount(ctx, id) {
    return {
      accountId: id,
      async claims() {
        return {
          sub: id,
          email: 'user@bigate.com',
          name: 'Faizal',
          preferred_username: 'faizal_bigate'
        };
      },
    };
  },
  cookies: { keys: ['kunci_rahasia_bigate_2026'] },
};

const oidc = new Provider(process.env.ISSUER_URL || `http://localhost:${PORT}`, configuration);

app.use(express.static(path.join(__dirname, 'public')));
app.use('/oidc', oidc.callback());

app.listen(PORT, () => {
  console.log(`BIGATE SSO aktif di port ${PORT}`);
  console.log(`Discovery URL: ${process.env.ISSUER_URL}/oidc/.well-known/openid-configuration`);
});