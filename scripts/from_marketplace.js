const fs = require('node:fs');
const path = require('node:path');

const file = 'stancer.php';
const fsOptions={
  encoding:'utf-8',
}

const switchToTrue = (
`            $this->configurations['STANCER_FROM_MARKETPLACE'] = [
                'default' => true,`
);
fs.readFile(file, fsOptions,(err,content)=>{
  if(err){
    throw err;
  }

  const data = content.replace(
      /.*\['STANCER_FROM_MARKETPLACE'\] = \[\n\s*'default' => false,/,
      switchToTrue
    );

  fs.writeFile(file,data,(err)=>{
    if(err){
      throw err;
    }
  })
});
