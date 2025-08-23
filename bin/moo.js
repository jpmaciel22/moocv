const { program } = require('commander');
const path = require('path');
const fs = require('fs');
const ssg = require('../ssg');
const serve = require('../server');

program
  .command('render')
  .description('Renderiza todos os arquivos YAML da pasta content/')
  .action(async () => {
    const contentDir = path.resolve('content');
    const files = fs.readdirSync(contentDir);

    for (const file of files) {
      if (file.endsWith('.yaml') || file.endsWith('.yml')) {
        const fullPath = path.join(contentDir, file);
        console.log(`Renderizando ${file}...`);
        await ssg(fullPath);
      }
    }
    
    console.log('Todos os arquivos foram processados!');
  });

program
  .command('serve <yaml>')
  .description('Inicia um servidor local com live reload')
  .action((yamlPath) => {
    const fullPath = path.resolve('content', yamlPath);
    serve(fullPath);
  });

program.parse(process.argv);