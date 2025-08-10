const fs = require('fs'); const admin = require('firebase-admin'); const path = require('path');
const args = process.argv.slice(2); let keyPath = './secrets/serviceAccountKey.json';
for(let i=0;i<args.length;i++){ if(args[i]==='--key') keyPath = args[i+1]; }
if(!fs.existsSync(keyPath)){ console.error('Service account key not found at', keyPath); process.exit(1); }
const serviceAccount = require(path.resolve(keyPath)); admin.initializeApp({ credential: admin.credential.cert(serviceAccount) });
const db = admin.firestore(); const demo = require('../data/demo_profiles.json');
(async function seed(){ try{ for(const p of demo){ const ref = db.collection('profiles').doc(p.id); await ref.set(Object.assign({createdAt: admin.firestore.FieldValue.serverTimestamp()}, p)); console.log('Seeded', p.id); } console.log('Seeding complete.'); process.exit(0);}catch(e){ console.error(e); process.exit(1);} })();
