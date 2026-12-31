const {execSync}=require('child_process'),fs=require('fs'),path=require('path');
const B=path.join(__dirname,'bin');fs.mkdirSync(B,{recursive:true});
if(process.platform!=='win32'){
  try{
    execSync('curl -sL https://github.com/projectdiscovery/subfinder/releases/download/v2.7.1/subfinder_2.7.1_linux_amd64.zip -o /tmp/sf.zip && unzip -o -j /tmp/sf.zip subfinder -d '+B,{stdio:'inherit'});
    execSync('curl -sL https://github.com/projectdiscovery/dnsx/releases/download/v1.2.3/dnsx_1.2.3_linux_amd64.zip -o /tmp/dx.zip && unzip -o -j /tmp/dx.zip dnsx -d '+B,{stdio:'inherit'});
    execSync('curl -sL https://github.com/projectdiscovery/httpx/releases/download/v1.8.2/httpx_1.8.2_linux_amd64.zip -o /tmp/hx.zip && unzip -o -j /tmp/hx.zip httpx -d '+B,{stdio:'inherit'});
    execSync('curl -sL https://github.com/projectdiscovery/naabu/releases/download/v2.4.0/naabu_2.4.0_linux_amd64.zip -o /tmp/nb.zip && unzip -o -j /tmp/nb.zip naabu -d '+B,{stdio:'inherit'});
    execSync('curl -sL https://github.com/projectdiscovery/nuclei/releases/download/v3.5.0/nuclei_3.5.0_linux_amd64.zip -o /tmp/nc.zip && unzip -o -j /tmp/nc.zip nuclei -d '+B,{stdio:'inherit'});
    execSync('chmod +x '+B+'/*',{stdio:'inherit'});
    execSync(B+'/nuclei -ut -silent',{stdio:'inherit',timeout:120000});
  }catch(e){console.log('binaries download failed (pipeline will fail on Render, chat still works):',e.message)}
}