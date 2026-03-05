require('dotenv').config();
console.log('--- ENV VERIFICATION ---');
console.log('SMTP_USER:', process.env.SMTP_USER);
console.log('SMTP_PASS:', process.env.SMTP_PASS ? 'FOUND' : 'NOT FOUND');
console.log('------------------------');
if (process.env.SMTP_USER === 'dasmitiksha@gmail.com' && process.env.SMTP_PASS === 'xkqw unwk osjq xfxb') {
    console.log('SUCCESS: Credentials match .env exactly.');
} else {
    console.log('FAILURE: Credentials do not match or are missing.');
}
