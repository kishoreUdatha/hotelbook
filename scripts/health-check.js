const http = require('http');

const services = [
  { name: 'User Service', url: 'http://localhost:3001/health' },
  { name: 'Hotel Service', url: 'http://localhost:3002/health' },
  { name: 'Restaurant Service', url: 'http://localhost:3003/health' },
  { name: 'Booking Service', url: 'http://localhost:3004/health' },
  { name: 'Frontend', url: 'http://localhost:5000' },
];

console.log('\n🔍 Checking service health...\n');

function checkService(service) {
  return new Promise((resolve) => {
    const url = new URL(service.url);
    const options = {
      hostname: url.hostname,
      port: url.port,
      path: url.pathname,
      method: 'GET',
      timeout: 5000,
    };

    const req = http.request(options, (res) => {
      if (res.statusCode === 200) {
        console.log(`✅ ${service.name.padEnd(25)} - Running on ${service.url}`);
        resolve(true);
      } else {
        console.log(`❌ ${service.name.padEnd(25)} - Returned status ${res.statusCode}`);
        resolve(false);
      }
    });

    req.on('error', () => {
      console.log(`❌ ${service.name.padEnd(25)} - Not responding`);
      resolve(false);
    });

    req.on('timeout', () => {
      console.log(`❌ ${service.name.padEnd(25)} - Timeout`);
      req.destroy();
      resolve(false);
    });

    req.end();
  });
}

async function checkAllServices() {
  const results = await Promise.all(services.map(checkService));
  const allHealthy = results.every(result => result);

  console.log('\n' + '='.repeat(60));
  if (allHealthy) {
    console.log('✅ All services are running!');
  } else {
    console.log('⚠️  Some services are not running. Check the logs above.');
  }
  console.log('='.repeat(60) + '\n');
}

checkAllServices();
