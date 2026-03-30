const fs = require('fs');

const csv = fs.readFileSync('./hospitaldataanalysis.csv', 'utf8');
const lines = csv.trim().split('\n');
const headers = lines[0].split(',').map(h => h.trim());

const data = lines.slice(1).map(line => {
  const vals = line.split(',');
  return {
    id: vals[0].trim(),
    age: parseInt(vals[1]),
    gender: vals[2].trim(),
    condition: vals[3].trim(),
    procedure: vals[4].trim(),
    cost: parseInt(vals[5]),
    lengthOfStay: parseInt(vals[6]),
    readmission: vals[7].trim() === 'Yes',
    outcome: vals[8].trim(),
    satisfaction: parseInt(vals[9]),
  };
});

fs.writeFileSync('./src/data/patients.json', JSON.stringify(data));
console.log(`Done: ${data.length} records written`);